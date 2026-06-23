// Weather for the selected location using Open-Meteo (no API key required).
import { useEffect, useState } from 'react';
import type { LangCode } from '../data/planets';
import type { Observer } from '../lib/useSkyData';
import { Cloud, CloudRain, CloudSnow, Sun, Wind, Droplets, Thermometer, Eye, CloudLightning, CloudFog } from 'lucide-react';

type Props = {
  observer: Observer;
  locationLabel: string;
  lang: LangCode;
};

type Weather = {
  temperature: number;
  windspeed: number;
  winddirection: number;
  weathercode: number;
  humidity?: number;
  visibility?: number;
  apparentTemperature?: number;
  isDay: boolean;
};

const STRINGS: Record<LangCode, Record<string, string>> = {
  en: { title: 'Local Weather', feels: 'Feels like', wind: 'Wind', humidity: 'Humidity', visibility: 'Visibility', loading: 'Loading weather…', failed: 'Weather unavailable', now: 'Now', calm: 'Calm', kmh: 'km/h', km: 'km', clear: 'Clear', partlyCloudy: 'Partly cloudy', overcast: 'Overcast', fog: 'Fog', drizzle: 'Drizzle', rain: 'Rain', snow: 'Snow', showers: 'Showers', thunderstorm: 'Thunderstorm', night: 'Night', day: 'Day' },
  de: { title: 'Lokales Wetter', feels: 'Gefühlt', wind: 'Wind', humidity: 'Luftfeuchte', visibility: 'Sicht', loading: 'Wetter wird geladen…', failed: 'Wetter nicht verfügbar', now: 'Jetzt', calm: 'Windstill', kmh: 'km/h', km: 'km', clear: 'Klar', partlyCloudy: 'Teilweise bewölkt', overcast: 'Bedeckt', fog: 'Nebel', drizzle: 'Nieselregen', rain: 'Regen', snow: 'Schnee', showers: 'Schauer', thunderstorm: 'Gewitter', night: 'Nacht', day: 'Tag' },
  fr: { title: 'Météo locale', feels: 'Ressenti', wind: 'Vent', humidity: 'Humidité', visibility: 'Visibilité', loading: 'Chargement…', failed: 'Météo indisponible', now: 'Maintenant', calm: 'Calme', kmh: 'km/h', km: 'km', clear: 'Clair', partlyCloudy: 'Partiellement nuageux', overcast: 'Couvert', fog: 'Brouillard', drizzle: 'Bruine', rain: 'Pluie', snow: 'Neige', showers: 'Averses', thunderstorm: 'Orage', night: 'Nuit', day: 'Jour' },
  ja: { title: '現地の天気', feels: '体感', wind: '風', humidity: '湿度', visibility: '視程', loading: '読み込み中…', failed: '天気情報なし', now: '現在', calm: '静穏', kmh: 'km/h', km: 'km', clear: '快晴', partlyCloudy: '一部曇り', overcast: '曇り', fog: '霧', drizzle: '霧雨', rain: '雨', snow: '雪', showers: 'にわか雨', thunderstorm: '雷雨', night: '夜', day: '昼' },
  zh: { title: '当地天气', feels: '体感', wind: '风速', humidity: '湿度', visibility: '能见度', loading: '加载中…', failed: '天气不可用', now: '当前', calm: '无风', kmh: '公里/时', km: '公里', clear: '晴朗', partlyCloudy: '局部多云', overcast: '阴', fog: '雾', drizzle: '毛毛雨', rain: '雨', snow: '雪', showers: '阵雨', thunderstorm: '雷暴', night: '夜', day: '日' },
  pt: { title: 'Clima local', feels: 'Sensação', wind: 'Vento', humidity: 'Umidade', visibility: 'Visibilidade', loading: 'Carregando…', failed: 'Clima indisponível', now: 'Agora', calm: 'Calmo', kmh: 'km/h', km: 'km', clear: 'Limpo', partlyCloudy: 'Parcialmente nublado', overcast: 'Nublado', fog: 'Neblina', drizzle: 'Garoa', rain: 'Chuva', snow: 'Neve', showers: 'Pancadas', thunderstorm: 'Tempestade', night: 'Noite', day: 'Dia' },
  hi: { title: 'स्थानीय मौसम', feels: 'महसूस', wind: 'हवा', humidity: 'नमी', visibility: 'दृश्यता', loading: 'लोड हो रहा है…', failed: 'मौसम अनुपलब्ध', now: 'अभी', calm: 'शांत', kmh: 'किमी/घं', km: 'किमी', clear: 'साफ', partlyCloudy: 'आंशिक बादल', overcast: 'बादल', fog: 'कोहरा', drizzle: 'बूंदाबांदी', rain: 'बारिश', snow: 'बर्फ', showers: 'झमाझम', thunderstorm: 'गरज के साथ बारिश', night: 'रात', day: 'दिन' },
};

function weatherIcon(code: number, isDay: boolean) {
  if (code === 0) return isDay ? <Sun size={28} className="text-accent-400" /> : <Sun size={28} className="text-space-400" />;
  if (code <= 3) return <Cloud size={28} className="text-space-300" />;
  if (code === 45 || code === 48) return <CloudFog size={28} className="text-space-300" />;
  if (code >= 51 && code <= 57) return <CloudRain size={28} className="text-primary-300" />;
  if (code >= 61 && code <= 67) return <CloudRain size={28} className="text-primary-300" />;
  if (code >= 71 && code <= 77) return <CloudSnow size={28} className="text-white" />;
  if (code >= 80 && code <= 82) return <CloudRain size={28} className="text-primary-300" />;
  if (code >= 85 && code <= 86) return <CloudSnow size={28} className="text-white" />;
  if (code >= 95) return <CloudLightning size={28} className="text-accent-400" />;
  return <Cloud size={28} className="text-space-300" />;
}

function weatherText(code: number, s: Record<string, string>): string {
  if (code === 0) return s.clear;
  if (code <= 3) return s.partlyCloudy;
  if (code === 45 || code === 48) return s.fog;
  if (code >= 51 && code <= 57) return s.drizzle;
  if (code >= 61 && code <= 67) return s.rain;
  if (code >= 71 && code <= 77) return s.snow;
  if (code >= 80 && code <= 82) return s.showers;
  if (code >= 85 && code <= 86) return s.snow;
  if (code >= 95) return s.thunderstorm;
  return s.partlyCloudy;
}

export default function WeatherPanel({ observer, locationLabel, lang }: Props) {
  const [weather, setWeather] = useState<Weather | null>(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const s = STRINGS[lang];

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setFailed(false);
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${observer.lat}&longitude=${observer.lng}&current=temperature_2m,apparent_temperature,is_day,relative_humidity_2m,weather_code,wind_speed_10m,wind_direction_10m,visibility&timezone=auto`;
    fetch(url)
      .then((r) => r.json())
      .then((d) => {
        if (cancelled || !d.current) return;
        setWeather({
          temperature: d.current.temperature_2m,
          apparentTemperature: d.current.apparent_temperature,
          windspeed: d.current.wind_speed_10m,
          winddirection: d.current.wind_direction_10m,
          weathercode: d.current.weather_code,
          humidity: d.current.relative_humidity_2m,
          visibility: d.current.visibility != null ? d.current.visibility / 1000 : undefined,
          isDay: d.current.is_day === 1,
        });
        setLoading(false);
      })
      .catch(() => {
        if (!cancelled) {
          setFailed(true);
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [observer.lat, observer.lng]);

  return (
    <div className="glass-panel p-6 h-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-xl font-bold text-white">{s.title}</h3>
        <span className="pill bg-white/5 text-space-300 text-[10px] uppercase tracking-wide">{locationLabel}</span>
      </div>

      {loading && <div className="text-space-400 text-sm py-8 text-center">{s.loading}</div>}
      {failed && !loading && <div className="text-error-400 text-sm py-8 text-center">{s.failed}</div>}

      {weather && !loading && !failed && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Main temp */}
          <div className="flex items-center gap-4 bg-space-800/50 rounded-xl p-4">
            {weatherIcon(weather.weathercode, weather.isDay)}
            <div>
              <div className="text-4xl font-bold text-white">{Math.round(weather.temperature)}°C</div>
              <div className="text-sm text-space-300">{weatherText(weather.weathercode, s)}</div>
            </div>
            <span className="ml-auto pill bg-secondary-700/40 text-secondary-200">
              {weather.isDay ? s.day : s.night}
            </span>
          </div>

          {/* Feels like */}
          <div className="bg-space-800/50 rounded-xl p-4 flex items-center gap-3">
            <Thermometer size={20} className="text-accent-400" />
            <div className="text-sm text-space-300">{s.feels}</div>
            <div className="ml-auto text-xl font-semibold text-white">
              {weather.apparentTemperature != null ? `${Math.round(weather.apparentTemperature)}°C` : '—'}
            </div>
          </div>

          {/* Wind */}
          <div className="bg-space-800/50 rounded-xl p-4 flex items-center gap-3">
            <Wind size={20} className="text-primary-300" />
            <div className="text-sm text-space-300">{s.wind}</div>
            <div className="ml-auto text-xl font-semibold text-white">
              {weather.windspeed < 1 ? s.calm : `${Math.round(weather.windspeed)} ${s.kmh}`}
            </div>
          </div>

          {/* Humidity */}
          <div className="bg-space-800/50 rounded-xl p-4 flex items-center gap-3">
            <Droplets size={20} className="text-primary-300" />
            <div className="text-sm text-space-300">{s.humidity}</div>
            <div className="ml-auto text-xl font-semibold text-white">
              {weather.humidity != null ? `${weather.humidity}%` : '—'}
            </div>
          </div>

          {/* Visibility */}
          <div className="bg-space-800/50 rounded-xl p-4 flex items-center gap-3 sm:col-span-2">
            <Eye size={20} className="text-secondary-300" />
            <div className="text-sm text-space-300">{s.visibility}</div>
            <div className="ml-auto text-xl font-semibold text-white">
              {weather.visibility != null ? `${weather.visibility.toFixed(1)} ${s.km}` : '—'}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
