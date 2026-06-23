// Given observer location + date + language, compute the live sky: planets, sun,
// moon, bright stars, and propagated satellites — including which are above the horizon.

import { useMemo } from 'react';
import {
  equatorialToHorizontal,
  sunPosition,
  moonPosition,
  planetPosition,
  julianDate,
} from './astronomy';
import { BRIGHT_STARS, starRadec, type Star } from '../data/stars';
import { PLANETS, type PlanetKey, planetInfo, type LangCode } from '../data/planets';
import { SATELLITES, type SatelliteDef } from '../data/satellites';
import { propagateSatellite, satelliteAltAz } from './satellite';

export type SkyObject =
  | {
      kind: 'planet';
      key: PlanetKey;
      name: string;
      symbol: string;
      color: string;
      altitude: number;
      azimuth: number;
      magnitude: number;
      description: string;
      visible: boolean;
    }
  | {
      kind: 'star';
      name: string;
      bayer: string;
      constellation: string;
      magnitude: number;
      color: string;
      altitude: number;
      azimuth: number;
      visible: boolean;
      description: string;
    }
  | {
      kind: 'satellite';
      name: string;
      color: string;
      orbitType: SatelliteDef['orbitType'];
      altitude: number;
      azimuth: number;
      distanceKm: number;
      visible: boolean;
      description: string;
      groundLat: number;
      groundLng: number;
      altKm: number;
    };

export type Observer = { lat: number; lng: number };

export type SkyData = {
  visibleCount: number;
  sun: { altitude: number; azimuth: number } | null;
  objects: SkyObject[];
};

function starDescription(s: Star, lang: LangCode): string {
  const base: Record<LangCode, (s: Star) => string> = {
    en: (s) => `Magnitude ${s.magnitude.toFixed(2)} star in the constellation ${s.constellation}.`,
    de: (s) => `Stern der Größe ${s.magnitude.toFixed(2)} im Sternbild ${s.constellation}.`,
    fr: (s) => `Étoile de magnitude ${s.magnitude.toFixed(2)} dans la constellation ${s.constellation}.`,
    ja: (s) => `星座${s.constellation}の${s.magnitude.toFixed(2)}等星。`,
    zh: (s) => `${s.constellation}星座中视星等 ${s.magnitude.toFixed(2)} 的恒星。`,
    pt: (s) => `Estrela de magnitude ${s.magnitude.toFixed(2)} na constelação de ${s.constellation}.`,
    hi: (s) => `${s.constellation} नक्षत्र में परिमाण ${s.magnitude.toFixed(2)} का तारा।`,
  };
  return base[lang](s);
}

export function useSkyData(
  observer: Observer,
  date: Date,
  lang: LangCode
): SkyData {
  return useMemo(() => {
    const jd = julianDate(date);
    const objects: SkyObject[] = [];
    let sunAlt = 0;
    let sunAz = 0;

    // Sun + planets
    for (const planet of PLANETS) {
      let radec;
      if (planet.key === 'sun') {
        radec = sunPosition(jd);
      } else if (planet.key === 'moon') {
        radec = moonPosition(jd);
      } else {
        radec = planetPosition(planet.key, jd);
      }
      const ha = equatorialToHorizontal(radec, date, observer.lat, observer.lng);
      const info = planetInfo(planet.key);
      if (planet.key === 'sun') {
        sunAlt = ha.altitude;
        sunAz = ha.azimuth;
      }
      objects.push({
        kind: 'planet',
        key: planet.key,
        name: planet.defaultName,
        symbol: info.symbol,
        color: info.color,
        altitude: ha.altitude,
        azimuth: ha.azimuth,
        magnitude: planet.key === 'sun' ? -26.7 : planet.key === 'moon' ? -12 : 0,
        description: planet.baseDescriptions[lang] ?? planet.baseDescriptions.en,
        visible: ha.altitude > -0.5,
      });
    }

    // Bright stars
    for (const star of BRIGHT_STARS) {
      const radec = starRadec(star);
      const ha = equatorialToHorizontal(radec, date, observer.lat, observer.lng);
      objects.push({
        kind: 'star',
        name: star.name,
        bayer: star.bayer,
        constellation: star.constellation,
        magnitude: star.magnitude,
        color: star.color,
        altitude: ha.altitude,
        azimuth: ha.azimuth,
        visible: ha.altitude > 0,
        description: starDescription(star, lang),
      });
    }

    // Satellites
    for (const sat of SATELLITES) {
      const sub = propagateSatellite(sat, date);
      const altaz = satelliteAltAz(sub, observer);
      objects.push({
        kind: 'satellite',
        name: sat.name,
        color: sat.color,
        orbitType: sat.orbitType,
        altitude: altaz.altitude,
        azimuth: altaz.azimuth,
        distanceKm: altaz.distanceKm,
        visible: altaz.altitude > 0,
        description: sat.description[lang] ?? sat.description.en,
        groundLat: sub.lat,
        groundLng: sub.lng,
        altKm: sub.altitudeKm,
      });
    }

    const visibleCount = objects.filter((o) => o.visible).length;
    return { visibleCount, sun: { altitude: sunAlt, azimuth: sunAz }, objects };
  }, [observer.lat, observer.lng, date, lang]);
}
