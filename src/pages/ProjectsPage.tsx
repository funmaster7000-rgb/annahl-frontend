import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, MapPin, CheckCircle, Eye } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Tashkent Park Modernizatsiya',
    description: 'Тошкент парки учун замонавий аттракционлар урнатиш лойихаси',
    status: 'completed',
    year: 2024,
    location: 'Toshkent',
    attractions: 8,
    image: 'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?w=600',
  },
  {
    id: 2,
    title: 'Samarkand Fun City',
    description: 'Самарканд шахрида катта развлекательный марказ куриш',
    status: 'in_progress',
    year: 2024,
    location: 'Samarqand',
    attractions: 15,
    image: 'https://images.unsplash.com/photo-1624488686310-82c5f9f7d0e4?w=600',
  },
  {
    id: 3,
    title: 'Bukhara Entertainment Hub',
    description: 'Бухоро вилояти учун замонавий парк лойихаси',
    status: 'planning',
    year: 2025,
    location: 'Buxoro',
    attractions: 12,
    image: 'https://images.unsplash.com/photo-1529943629239-4b8f2df83b5a?w=600',
  },
  {
    id: 4,
    title: 'Navoi Children Park',
    description: 'Навоий вилояти учун болалар парки лойихаси',
    status: 'completed',
    year: 2023,
    location: 'Navoi',
    attractions: 6,
    image: 'https://images.unsplash.com/photo-1596838132731-3301c2fd9356?w=600',
  },
];

export default function ProjectsPage() {
  return (
    <div className="min-h-screen py-24">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-black mb-4">
            <span className="text-gradient-gold">Лойиҳалар</span>
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Бизнес учун мураккаб ва буюк лойиҳалар
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="card-gradient overflow-hidden group">
              {/* Image */}
              <div className="relative h-56 -mx-6 -mt-6 mb-6 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black-50 to-transparent" />
                <span className={`absolute top-4 right-4 px-4 py-2 rounded-full text-sm font-semibold ${
                  project.status === 'completed' ? 'bg-green-500 text-white' :
                  project.status === 'in_progress' ? 'bg-neon-blue text-black' :
                  'bg-gold text-black'
                }`}>
                  {project.status === 'completed' ? 'Тугалланган' :
                   project.status === 'in_progress' ? 'Давом этаяпти' : 'Режалаштирилган'}
                </span>
              </div>

              {/* Content */}
              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-gold transition-colors">
                {project.title}
              </h3>
              <p className="text-white/60 mb-6 leading-relaxed">{project.description}</p>

              {/* Meta */}
              <div className="flex items-center gap-6 mb-6">
                <div className="flex items-center gap-2 text-white/60">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">{project.location}</span>
                </div>
                <div className="flex items-center gap-2 text-white/60">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">{project.year}</span>
                </div>
                <div className="flex items-center gap-2 text-white/60">
                  <CheckCircle className="w-4 h-4" />
                  <span className="text-sm">{project.attractions} аттракцион</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-4">
                <button className="btn-outline flex-1 flex items-center justify-center gap-2">
                  <Eye className="w-4 h-4" />
                  Баттафсил
                </button>
                <button className="btn-primary flex-1 flex items-center justify-center gap-2">
                  <ArrowRight className="w-4 h-4" />
                  Ариза
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <div className="card-premium inline-block">
            <h3 className="text-xl font-bold text-white mb-4">Янги лойиҳа режалаштирмоқчимисиз?</h3>
            <p className="text-white/60 mb-6">Биз сизга ёрдам берамиз. Богланиш.</p>
            <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
              Богланиш
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}