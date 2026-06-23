// Location search box with autocomplete (debounced Nominatim querying).
import { useEffect, useRef, useState } from 'react';
import { searchLocations, type GeoResult } from '../lib/geocode';
import type { LatLng } from '../lib/satellite';
import { Search, MapPin, X, Loader2 } from 'lucide-react';

type Props = {
  onSelect: (loc: LatLng, label: string) => void;
  placeholder?: string;
};

export default function LocationSearch({ onSelect, placeholder = 'Search a city, country…' }: Props) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<GeoResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      const r = await searchLocations(query);
      setResults(r);
      setLoading(false);
    }, 350);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [query]);

  const choose = (r: GeoResult) => {
    onSelect({ lat: r.lat, lng: r.lng }, r.short);
    setQuery(r.short);
    setResults([]);
    setFocused(false);
  };

  return (
    <div className="relative w-full">
      <div className="flex items-center gap-2 px-3 py-2 rounded-xl glass border border-white/10 focus-within:border-primary-500/50 transition-colors">
        <Search size={16} className="text-space-400 shrink-0" />
        <input
          value={query}
          placeholder={placeholder}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          className="flex-1 bg-transparent outline-none text-sm text-white placeholder:text-space-500"
        />
        {loading && <Loader2 size={14} className="text-primary-400 animate-spin" />}
        {query && !loading && (
          <button onClick={() => { setQuery(''); setResults([]); }} className="text-space-500 hover:text-white">
            <X size={14} />
          </button>
        )}
      </div>
      {focused && results.length > 0 && (
        <div className="absolute z-30 mt-2 w-full rounded-xl glass-panel p-1 animate-slide-up">
          {results.map((r, i) => (
            <button
              key={`${r.lat}-${r.lng}-${i}`}
              onClick={() => choose(r)}
              className="w-full flex items-start gap-2 px-3 py-2 rounded-lg text-left text-sm text-space-200 hover:bg-white/5 transition-colors"
            >
              <MapPin size={14} className="text-secondary-400 mt-0.5 shrink-0" />
              <span className="line-clamp-2">{r.displayName}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
