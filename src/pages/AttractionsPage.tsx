import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Grid, List, ChevronRight, MapPin, Calendar, Award } from 'lucide-react';

const attractions = [
  {
    id: 'att-001',
    name: 'Roller Coaster "Thunder"',
    model: 'RC-2000',
    manufacturer: 'Vekoma',
    location: 'Tashkent Park',
    year: 2019,
    status: 'active',
    category: 'roller-coaster',
    image: 'https://images.unsplash.com/photo-1624488686310-82c5f9f7d0e4?w=600',
    speed: '120 km/h',
    height: '45m',
    capacity: '32 passengers',
  },
  {
    id: 'att-002',
    name: 'Ferris Wheel "Sky Eye"',
    model: 'FH-150',
    manufacturer: 'Sinotop',
    location: 'Samarkand Central',
    year: 2020,
    status: 'active',
    category: 'ferris-wheel',
    image: 'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?w=600',
    speed: '20 min/rotation',
    height: '55m',
    capacity: '168 passengers',
  },
  {
    id: 'att-003',
    name: 'Drop Tower "Free Fall"',
    model: 'DT-80',
    manufacturer: 'S&S Worldwide',
    location: 'Bukhara Park',
    year: 2021,
    status: 'maintenance',
    category: 'tower',
    image: 'https://images.unsplash.com/photo-1529943629239-4b8f2df83b5a?w=600',
    speed: '100 km/h',
    height: '80m',
    capacity: '24 passengers',
  },
  {
    id: 'att-004',
    name: 'Carousel "Golden Horse"',
    model: 'CH-50',
    manufacturer: 'Mack Rides',
    location: 'Navoi Entertainment',
    year: 2018,
    status: 'active',
    category: 'carousel',
    image: 'https://images.unsplash.com/photo-1596838132731-3301c2fd9356?w=600',
    speed: '12 rpm',
    height: '8m',
    capacity: '72 passengers',
  },
  {
    id: 'att-005',
    name: 'Bumper Cars "Electric Arena"',
    model: 'BC-200',
    manufacturer: 'Zierer',
    location: 'Tashkent Park',
    year: 2022,
    status: 'active',
    category: 'bumper',
    image: 'https://images.unsplash.com/photo-1581369388295-a63e7f29d7d5?w=600',
    speed: '15 km/h',
    height: '1.5m',
    capacity: '20 cars',
  },
  {
    id: 'att-006',
    name: 'Pendulum "Vortex"',
    model: 'PT-120',
    manufacturer: 'Vekoma',
    location: 'Fergana Amusement',
    year: 2020,
    status: 'active',
    category: 'pendulum',
    image: 'https://images.unsplash.com/photo-1624474168585-d5c4d6a47e59?w=600',
    speed: '90 km/h',
    height: '35m',
    capacity: '40 passengers',
  },
];

const categories = [
  { id: 'all', label: 'Барчаси' },
  { id: 'roller-coaster', label: 'Роллеркостер' },
  { id: 'ferris-wheel', label: 'Айлана' },
  { id: 'tower', label: 'Мураккаб' },
  { id: 'carousel', label: 'Карусел' },
  { id: 'bumper', label: 'Зарба' },
  { id: 'pendulum', label: 'Маятник' },
];

export default function AttractionsPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredAttractions = attractions.filter((att) => {
    const matchesCategory = selectedCategory === 'all' || att.category === selectedCategory;
    const matchesSearch = att.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          att.manufacturer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen py-24">
      {/* Header */}
      <div className="container mx-auto px-6 mb-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-black mb-4">
            <span className="text-gradient-gold">Аттракционлар</span>
          </h1>
          <p className="text-white/60 text-lg">
            Узбекистон бўйлаб барча аттракционлар базаси
          </p>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row items-center gap-4 mb-8">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
            <input
              type="text"
              placeholder="Аттракцион излаш..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-premium pl-12"
            />
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-3 rounded-lg transition-colors ${
                viewMode === 'grid' ? 'bg-gold text-black' : 'glass hover:border-gold/50'
              }`}
            >
              <Grid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-3 rounded-lg transition-colors ${
                viewMode === 'list' ? 'bg-gold text-black' : 'glass hover:border-gold/50'
              }`}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Categories */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-gradient-gold text-black'
                  : 'glass hover:border-gold/50'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid/List View */}
      <div className="container mx-auto px-6">
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAttractions.map((attraction) => (
              <Link
                key={attraction.id}
                to={`/attractions/${attraction.id}`}
                className="group card-gradient overflow-hidden"
              >
                {/* Image */}
                <div className="relative h-48 -mx-6 -mt-6 mb-4 overflow-hidden">
                  <img
                    src={attraction.image}
                    alt={attraction.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black-50 to-transparent" />
                  <span className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold ${
                    attraction.status === 'active'
                      ? 'bg-green-500/90 text-white'
                      : 'bg-yellow-500/90 text-black'
                  }`}>
                    {attraction.status === 'active' ? 'Фаол' : 'Тех.хизмат'}
                  </span>
                </div>

                {/* Content */}
                <div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-gold transition-colors">
                    {attraction.name}
                  </h3>
                  <p className="text-white/60 text-sm mb-4">{attraction.manufacturer}</p>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-2 mb-4">
                    <div className="text-center p-2 glass rounded-lg">
                      <div className="text-gold font-bold text-sm">{attraction.speed.split(' ')[0]}</div>
                      <div className="text-white/40 text-xs">{attraction.speed.split(' ')[1] || ''}</div>
                    </div>
                    <div className="text-center p-2 glass rounded-lg">
                      <div className="text-gold font-bold text-sm">{attraction.height}</div>
                      <div className="text-white/40 text-xs">баландлик</div>
                    </div>
                    <div className="text-center p-2 glass rounded-lg">
                      <div className="text-gold font-bold text-sm">{attraction.capacity.split(' ')[0]}</div>
                      <div className="text-white/40 text-xs">capacity</div>
                    </div>
                  </div>

                  {/* Meta */}
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-white/60">
                      <MapPin className="w-4 h-4" />
                      {attraction.location}
                    </div>
                    <div className="flex items-center gap-2 text-white/40">
                      <Calendar className="w-4 h-4" />
                      {attraction.year}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredAttractions.map((attraction) => (
              <Link
                key={attraction.id}
                to={`/attractions/${attraction.id}`}
                className="group flex items-center gap-6 card-gradient p-4"
              >
                <img
                  src={attraction.image}
                  alt={attraction.name}
                  className="w-32 h-24 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-bold text-white group-hover:text-gold transition-colors">
                      {attraction.name}
                    </h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      attraction.status === 'active'
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {attraction.status === 'active' ? 'Фаол' : 'Тех.хизмат'}
                    </span>
                  </div>
                  <p className="text-white/60 text-sm mb-2">{attraction.manufacturer} - {attraction.model}</p>
                  <div className="flex items-center gap-4 text-sm text-white/40">
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {attraction.location}</span>
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {attraction.year}</span>
                    <span>{attraction.speed}</span>
                  </div>
                </div>
                <ChevronRight className="w-6 h-6 text-white/40 group-hover:text-gold transition-colors" />
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Empty State */}
      {filteredAttractions.length === 0 && (
        <div className="text-center py-20">
          <Award className="w-16 h-16 text-white/20 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-white/60 mb-2">Аттракцион топилмади</h3>
          <p className="text-white/40">Излаш параметрларини ўзгартиринг</p>
        </div>
      )}
    </div>
  );
}