import { useState, useMemo, useEffect } from 'react';
import { db } from '../lib/firebase';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { tourism as staticTourism } from '../data/tourism';
import type { TourismItem, BudgetTier } from '../types/tourism';
import { cities as allCities } from '../data/cities';
import { TourismCard } from '../components/ui/TourismCard';
import { CultureSection } from '../components/ui/CultureSection';
import { Search, Compass, Map as MapIcon, Coffee, Building, Train, Star, Sparkles, ArrowRight, Plus, MapPin, X, Navigation } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { stadiums } from '../data/stadiums';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});
const tourismMapIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-gold.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34], shadowSize: [41, 41]
});
const stadiumMapIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34], shadowSize: [41, 41]
});

function FlyToCity({ city }: { city: string | null }) {
  const map = useMap();
  useEffect(() => {
    if (!city) {
      map.flyTo([31.7917, -7.0926], 5, { duration: 1.2 });
      return;
    }
    import('../data/cities').then(({ cities }) => {
      const found = cities.find(c => c.name.toLowerCase() === city.toLowerCase());
      if (found) map.flyTo(found.coordinates, 11, { duration: 1.2 });
    });
  }, [city, map]);
  return null;
}

export function TourismPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [detectedCity, setDetectedCity] = useState<string | null>(null);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['all']);
  const [selectedCities, setSelectedCities] = useState<string[]>([]);
  const [selectedBudget, setSelectedBudget] = useState<BudgetTier | 'all'>('all');
  const [sortBy, setSortBy] = useState('Highest Rated');
  const [tourism, setTourism] = useState<TourismItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCity = async () => {
      try {
        const res = await fetch('https://ipinfo.io/json');
        const data = await res.json();
        if (data && data.city) {
          setDetectedCity(data.city);
          setSelectedCities(prev => prev.length === 0 ? [data.city] : prev);
          return;
        }
      } catch (e) { console.warn("ipinfo failed", e); }

      try {
        const res = await fetch('https://freeipapi.com/api/json');
        const data = await res.json();
        if (data && data.cityName) {
          setDetectedCity(data.cityName);
          setSelectedCities(prev => prev.length === 0 ? [data.cityName] : prev);
        }
      } catch (e) { console.warn("freeip failed", e); }
    };
    fetchCity();
  }, []);

  useEffect(() => {
    if (!db) { setLoading(false); return; }
    const q = query(collection(db, 'tourism'), orderBy('rating', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fbData = snapshot.docs.map(doc => ({ ...doc.data() } as TourismItem));
      const combinedData = [...fbData, ...staticTourism];

      const uniqueData = Object.values(
        combinedData.reduce((acc, item) => {
          acc[item.id] = item;
          return acc;
        }, {} as Record<string, TourismItem>)
      );

      setTourism(uniqueData);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const filteredTourism = useMemo(() => {
    let result = tourism.filter(item => {
      const matchesSearch = !searchQuery || 
                            item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.cityId.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory = selectedCategories.includes('all') || selectedCategories.includes(item.category);
      const matchesBudget = selectedBudget === 'all' || item.budget === selectedBudget;
      const matchesCity = selectedCities.length === 0 || selectedCities.some(c => item.cityId.toLowerCase().includes(c.toLowerCase()) || item.address.toLowerCase().includes(c.toLowerCase()));

      return matchesSearch && matchesCategory && matchesBudget && matchesCity;
    });

    if (sortBy === 'Highest Rated') {
      result.sort((a,b) => b.rating - a.rating);
    } else if (sortBy === 'Price: Low to High') {
      const w: Record<string, number> = { low: 1, medium: 2, premium: 3 };
      result.sort((a,b) => w[a.budget] - w[b.budget]);
    } else if (sortBy === 'Price: High to Low') {
      const w: Record<string, number> = { low: 1, medium: 2, premium: 3 };
      result.sort((a,b) => w[b.budget] - w[a.budget]);
    }

    return result;
  }, [tourism, searchQuery, selectedCategories, selectedCities, selectedBudget, sortBy]);

  const categories = [
    { id: 'all', label: 'All', icon: <Compass className="w-4 h-4" /> },
    { id: 'attraction', label: 'Attractions', icon: <MapIcon className="w-4 h-4" /> },
    { id: 'hotel', label: 'Hotels', icon: <Building className="w-4 h-4" /> },
    { id: 'restaurant', label: 'Restaurants', icon: <Coffee className="w-4 h-4" /> },
    { id: 'transport', label: 'Transport', icon: <Train className="w-4 h-4" /> },
    { id: 'pharmacy', label: 'Pharmacies', icon: <Plus className="w-4 h-4" /> },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-bg-light dark:bg-gray-950 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-morocco-red border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="bg-bg-light dark:bg-gray-950 min-h-screen pb-20 transition-colors">
      <div className="relative h-[500px] flex items-center justify-center overflow-hidden bg-gray-950">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1597212618440-806262de4f6b?q=80&w=2000&auto=format&fit=crop" 
            alt="Marrakech" 
            onError={(e) => {
              (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?q=80&w=2000&auto=format&fit=crop";
            }}
            className="w-full h-full object-cover opacity-40 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/20 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-morphism text-morocco-gold text-[10px] font-bold uppercase tracking-[0.2em] mb-8">
            <Sparkles className="w-3 h-3" />
            Kingdom Explorer
          </div>
          <h1 className="text-6xl md:text-8xl font-black text-white mb-6 tracking-tighter uppercase leading-none">
            Discover <span className="text-morocco-gold">Morocco</span>
          </h1>
          <p className="text-gray-300 text-xl max-w-3xl mx-auto mb-12 font-medium leading-relaxed">
            From the Atlas mountains to the Sahara dunes. Experience a world of wonders beyond the pitch.
          </p>

          <div className="max-w-3xl mx-auto relative group">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-500 w-6 h-6 group-focus-within:text-morocco-red transition-colors" />
            <input 
              type="text" 
              placeholder="Search destinations, hidden gems, or hotels..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-16 pr-6 py-6 glass-morphism border-white/10 text-white placeholder-gray-500 rounded-[2rem] focus:outline-none focus:ring-4 focus:ring-morocco-red/30 focus:bg-white/10 transition-all font-bold tracking-wide text-lg shadow-2xl"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="glass-morphism rounded-[2.5rem] p-8 md:p-10 shadow-2xl border-white/20 dark:border-white/5 flex flex-col lg:flex-row gap-8 mb-16">
          <div className="flex-1">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-[0.2em]">Explore Categories</h3>
              {detectedCity && !searchQuery && (
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-morocco-red/10 text-morocco-red text-[10px] font-bold uppercase tracking-widest animate-in fade-in slide-in-from-right-4 duration-500">
                  <MapPin className="w-3 h-3" />
                  Now in: <span className="text-morocco-gold">{detectedCity}</span>
                  <button 
                    onClick={() => setDetectedCity(null)}
                    className="ml-2 hover:bg-morocco-red hover:text-white rounded-full p-0.5 transition-all"
                    title="Clear city filter"
                  >
                    <X className="w-2.5 h-2.5" />
                  </button>
                </div>
              )}
            </div>
            <div className="flex flex-wrap gap-3">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategories(prev => {
                      if (cat.id === 'all') return ['all'];
                      const filtered = prev.filter(c => c !== 'all');
                      return filtered.includes(cat.id) 
                        ? (filtered.length === 1 ? ['all'] : filtered.filter(c => c !== cat.id))
                        : [...filtered, cat.id];
                    });
                  }}
                  className={`flex items-center gap-3 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${
                    selectedCategories.includes(cat.id) 
                      ? 'bg-morocco-red text-white shadow-xl shadow-morocco-red/20 scale-105' 
                      : 'bg-white/50 dark:bg-gray-800/50 text-gray-500 dark:text-gray-400 hover:bg-white dark:hover:bg-gray-700'
                  }`}
                >
                  <div className={selectedCategories.includes(cat.id) ? 'text-white' : 'text-morocco-gold'}>{cat.icon}</div>
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="mt-8 border-t border-white/10 pt-8">
              <h3 className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-[0.2em] mb-6">Select Cities</h3>
              <div className="flex flex-wrap gap-2">
                {allCities.slice(0, 10).map(city => (
                  <button
                    key={city.id}
                    onClick={() => {
                      setSelectedCities(prev => 
                        prev.includes(city.name) 
                          ? prev.filter(c => c !== city.name)
                          : [...prev, city.name]
                      );
                    }}
                    className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border ${
                      selectedCities.includes(city.name)
                        ? 'bg-morocco-gold/10 border-morocco-gold text-morocco-gold shadow-lg shadow-morocco-gold/5'
                        : 'bg-transparent border-gray-100 dark:border-gray-800 text-gray-400 hover:border-morocco-gold/30'
                    }`}
                  >
                    {city.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:w-80 border-t lg:border-t-0 lg:border-l border-white/10 dark:border-white/5 pt-8 lg:pt-0 lg:pl-8 flex flex-col justify-between">
            <div>
              <h3 className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-[0.2em] mb-6">Budget Level</h3>
              <div className="flex gap-3">
                {[
                  { id: 'all', label: 'All' },
                  { id: 'low', label: '$' },
                  { id: 'medium', label: '$$' },
                  { id: 'premium', label: '$$$' }
                ].map(b => (
                  <button 
                     key={b.id}
                    onClick={() => setSelectedBudget(b.id as BudgetTier | 'all')}
                    className={`flex-1 py-3.5 rounded-2xl font-black text-xs transition-all text-center ${
                      selectedBudget === b.id 
                        ? 'bg-morocco-gold text-white shadow-xl shadow-morocco-gold/20 scale-110' 
                        : 'bg-white/50 dark:bg-gray-800/50 text-gray-500 dark:text-gray-400 hover:bg-white dark:hover:bg-gray-700'
                    }`}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-white/10 dark:border-white/5">
              <h3 className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-[0.2em] mb-6">Sort Results</h3>
              <div className="relative group">
                <select 
                  value={sortBy} 
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full bg-white/50 dark:bg-gray-950 border border-gray-100 dark:border-gray-800 text-gray-700 dark:text-gray-300 py-4 px-6 rounded-2xl text-[10px] font-black uppercase tracking-widest focus:outline-none focus:ring-4 focus:ring-morocco-red/10 shadow-sm cursor-pointer hover:border-morocco-red/30 transition-all appearance-none"
                >
                  <option className="bg-white dark:bg-gray-900">Highest Rated</option>
                  <option className="bg-white dark:bg-gray-900">Closest to Stadiums</option>
                  <option className="bg-white dark:bg-gray-900">Price: Low to High</option>
                  <option className="bg-white dark:bg-gray-900">Price: High to Low</option>
                </select>
                <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-morocco-gold">
                  <ArrowRight className="w-4 h-4 rotate-90" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-10">
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tighter uppercase">
            Found <span className="text-morocco-red">{filteredTourism.length}</span> Local Gems
          </h2>
          <div className="w-20 h-1.5 bg-morocco-gold mt-4 rounded-full"></div>
        </div>

        {filteredTourism.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredTourism.map((item, idx) => (
              <div key={item.id} className="animate-in fade-in slide-in-from-bottom-8 duration-700" style={{ animationDelay: `${idx * 0.05}s` }}>
                <TourismCard item={item} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-32 glass-morphism rounded-[3rem] border-white/20">
            <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-400">
              <Search className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-2 uppercase tracking-tight">No results found</h3>
            <p className="text-gray-500 dark:text-gray-400 font-medium mb-8">Try adjusting your filters or search query.</p>
            <button 
              onClick={() => { setSearchQuery(''); setSelectedCategories(['all']); setSelectedCities([]); setSelectedBudget('all'); }}
              className="px-8 py-4 bg-morocco-red text-white font-black text-xs uppercase tracking-widest rounded-xl hover:scale-105 transition-all shadow-xl shadow-morocco-red/20"
            >
              Clear all filters
            </button>
          </div>
        )}

        <div className="mt-24 mb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 text-morocco-red font-black text-[10px] uppercase tracking-[0.3em] mb-4">
                <MapIcon className="w-4 h-4" />
                Interactive Map
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tighter uppercase leading-none">
                Explore on a <br/><span className="text-morocco-red">Map</span>
              </h2>
            </div>
            <p className="text-gray-500 dark:text-gray-400 max-w-md font-medium">All hotels, restaurants, attractions, and stadiums plotted on a live map of Morocco.</p>
          </div>

          <div className="w-full h-[520px] rounded-[2rem] overflow-hidden shadow-2xl border border-gray-100 dark:border-gray-800">
            <MapContainer
              center={[31.7917, -7.0926]}
              zoom={5}
              style={{ height: '100%', width: '100%' }}
            >
              <FlyToCity city={selectedCities.length > 0 ? selectedCities[selectedCities.length - 1] : null} />
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
              />

              {selectedCategories.includes('all') && stadiums.map(stadium => (
                <Marker key={stadium.id} position={stadium.coordinates} icon={stadiumMapIcon}>
                  <Popup>
                    <div className="w-56 overflow-hidden">
                      <img src={stadium.image} alt={stadium.name} className="w-full h-24 object-cover rounded-lg mb-2" />
                      <div className="flex items-center gap-1 text-[8px] font-black text-red-600 uppercase tracking-widest mb-1">
                        <Navigation className="w-3 h-3" /> Stadium
                      </div>
                      <p className="font-black text-gray-900 text-sm">{stadium.name}</p>
                      <p className="text-[10px] text-gray-500">{stadium.cityId} · {stadium.capacity.toLocaleString()} seats</p>
                    </div>
                  </Popup>
                </Marker>
              ))}

              {staticTourism.filter(item => selectedCategories.includes('all') || selectedCategories.includes(item.category)).map((item, idx) => {
                const sameCoords = staticTourism.filter((t, i) =>
                  i < idx &&
                  t.coordinates[0] === item.coordinates[0] &&
                  t.coordinates[1] === item.coordinates[1]
                ).length;
                const jLat = item.coordinates[0] + (sameCoords > 0 ? Math.sin(sameCoords) * 0.0005 : 0);
                const jLng = item.coordinates[1] + (sameCoords > 0 ? Math.cos(sameCoords) * 0.0005 : 0);
                return (
                  <Marker key={item.id} position={[jLat, jLng]} icon={tourismMapIcon}>
                    <Popup>
                      <div className="w-56 overflow-hidden">
                        <img src={item.image} alt={item.name} className="w-full h-24 object-cover rounded-lg mb-2" />
                        <div className="flex items-center gap-1 text-[8px] font-black text-yellow-600 uppercase tracking-widest mb-1">
                          <Star className="w-3 h-3 fill-current" /> {item.category}
                        </div>
                        <p className="font-black text-gray-900 text-sm">{item.name}</p>
                        <p className="text-[10px] text-gray-500">{item.cityId} · ★ {item.rating}</p>
                      </div>
                    </Popup>
                  </Marker>
                );
              })}
            </MapContainer>
          </div>
        </div>

        <div className="mt-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 text-morocco-gold font-black text-[10px] uppercase tracking-[0.3em] mb-4">
                <Star className="w-4 h-4 fill-current" />
                Featured Experiences
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tighter uppercase leading-none">
                Authentic <br/><span className="text-morocco-red">Traditions</span>
              </h2>
            </div>
            <p className="text-gray-500 dark:text-gray-400 max-w-md font-medium">Immerse yourself in history. From ancient souks to local craftsmanship.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {[
              { 
                title: 'Culinary Masterclass', 
                desc: 'Discover the secrets of tajine and mint tea with local chefs.', 
                img: 'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?q=80&w=800&auto=format&fit=crop' 
              },
              { 
                title: 'Artisan Heritage', 
                desc: 'Visit the ancient tanneries and learn leather craft from masters.', 
                img: 'https://images.unsplash.com/photo-1556950961-8c092986258e?q=80&w=800&auto=format&fit=crop' 
              }
            ].map((exp, i) => (
              <div key={i} className="group relative h-[450px] rounded-[3rem] overflow-hidden shadow-2xl transition-all duration-700 hover:-translate-y-2">
                <img src={exp.img} alt={exp.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/20 to-transparent"></div>
                <div className="absolute inset-0 p-12 flex flex-col justify-end">
                   <h3 className="text-3xl font-black text-white mb-3 tracking-tighter uppercase">{exp.title}</h3>
                   <p className="text-gray-300 font-medium mb-8 max-w-xs">{exp.desc}</p>
                   <button className="flex items-center gap-3 text-white font-black text-xs uppercase tracking-widest group/btn">
                     Book Experience
                     <ArrowRight className="w-5 h-5 text-morocco-red group-hover/btn:translate-x-2 transition-transform" />
                   </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <CultureSection />
    </div>
  );
}
