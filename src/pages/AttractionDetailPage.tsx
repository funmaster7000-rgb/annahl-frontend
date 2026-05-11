import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Calendar, Settings, CheckCircle, AlertTriangle, Clock, FileText, Video, Image, QrCode, Shield } from 'lucide-react';

const attraction = {
  id: 'att-001',
  name: 'Roller Coaster "Thunder"',
  model: 'RC-2000',
  manufacturer: 'Vekoma',
  serialNumber: 'VK-RC-2019-001',
  location: 'Tashkent Park',
  gps: '41.2995, 69.2401',
  year: 2019,
  status: 'active',
  lastInspection: '2024-05-15',
  nextInspection: '2024-08-15',
  specs: {
    speed: '120 km/h',
    height: '45m',
    length: '1200m',
    capacity: '32 passengers',
    power: '450 kW',
    drops: '3',
  },
  inspections: [
    { date: '2024-05-15', inspector: 'Alimov A.', result: 'passed', notes: 'Барча тизимлар ишлайди' },
    { date: '2024-02-10', inspector: 'Karimov B.', result: 'passed', notes: 'Техник холат яхши' },
    { date: '2023-11-20', inspector: 'Rahimov C.', result: 'warning', notes: 'Авайхолат кузатилди' },
  ],
  certificates: [
    { type: 'ISO 9001', expiry: '2025-12-31', status: 'valid' },
    { type: 'EU Safety', expiry: '2025-06-30', status: 'valid' },
    { type: 'UZ Standard', expiry: '2024-12-31', status: 'expiring' },
  ],
  photos: [
    'https://images.unsplash.com/photo-1624488686310-82c5f9f7d0e4?w=600',
    'https://images.unsplash.com/photo-1596838132731-3301c2fd9356?w=600',
    'https://images.unsplash.com/photo-1581369388295-a63e7f29d7d5?w=600',
  ],
};

export default function AttractionDetailPage() {
  const { id } = useParams();

  return (
    <div className="min-h-screen py-24">
      <div className="container mx-auto px-6">
        {/* Back Button */}
        <Link to="/attractions" className="inline-flex items-center gap-2 text-white/60 hover:text-gold transition-colors mb-8">
          <ArrowLeft className="w-5 h-5" />
          Орқага
        </Link>

        {/* Hero Section */}
        <div className="relative rounded-3xl overflow-hidden mb-12">
          <img
            src={attraction.photos[0]}
            alt={attraction.name}
            className="w-full h-96 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <div className="flex items-center gap-3 mb-4">
              <span className={`px-4 py-1 rounded-full text-sm font-semibold ${
                attraction.status === 'active' ? 'bg-green-500 text-white' : 'bg-yellow-500 text-black'
              }`}>
                {attraction.status === 'active' ? 'Фаол' : 'Техник хизмат'}
              </span>
              <span className="badge-gold">ID: {attraction.id.toUpperCase()}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-white mb-2">{attraction.name}</h1>
            <p className="text-white/60 text-lg">{attraction.manufacturer} | {attraction.model}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Technical Specs */}
            <div className="card-premium">
              <div className="flex items-center gap-3 mb-6">
                <Settings className="w-6 h-6 text-gold" />
                <h2 className="text-2xl font-bold text-white">Техник Тахаффуслар</h2>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {Object.entries(attraction.specs).map(([key, value]) => (
                  <div key={key} className="glass rounded-xl p-4">
                    <div className="text-gold font-bold text-lg mb-1">{value}</div>
                    <div className="text-white/60 text-sm capitalize">{key.replace('_', ' ')}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Location */}
            <div className="card-premium">
              <div className="flex items-center gap-3 mb-6">
                <MapPin className="w-6 h-6 text-gold" />
                <h2 className="text-2xl font-bold text-white">Жойлашув</h2>
              </div>
              <div className="glass rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-white font-medium">{attraction.location}</span>
                  <span className="text-white/60 text-sm font-mono">{attraction.gps}</span>
                </div>
                <div className="h-48 bg-black-100 rounded-xl flex items-center justify-center">
                  <div className="text-center text-white/40">
                    <MapPin className="w-8 h-8 mx-auto mb-2" />
                    <p>Xarita bu yerda</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Photo Gallery */}
            <div className="card-premium">
              <div className="flex items-center gap-3 mb-6">
                <Image className="w-6 h-6 text-gold" />
                <h2 className="text-2xl font-bold text-white">Фото Галерея</h2>
              </div>
              <div className="grid grid-cols-3 gap-4">
                {attraction.photos.map((photo, i) => (
                  <div key={i} className="aspect-square rounded-xl overflow-hidden">
                    <img src={photo} alt="" className="w-full h-full object-cover hover:scale-110 transition-transform duration-300" />
                  </div>
                ))}
              </div>
            </div>

            {/* Inspection History */}
            <div className="card-premium">
              <div className="flex items-center gap-3 mb-6">
                <Shield className="w-6 h-6 text-gold" />
                <h2 className="text-2xl font-bold text-white">Инспекция Тарихи</h2>
              </div>
              <div className="space-y-4">
                {attraction.inspections.map((inspection, i) => (
                  <div key={i} className="glass rounded-xl p-4 flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      inspection.result === 'passed' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {inspection.result === 'passed' ? <CheckCircle className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <span className="text-white font-medium">{inspection.inspector}</span>
                        <span className="text-white/40 text-sm">{inspection.date}</span>
                      </div>
                      <p className="text-white/60 text-sm">{inspection.notes}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      inspection.result === 'passed' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {inspection.result === 'passed' ? 'Утди' : 'Огоҳлантириш'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Info */}
            <div className="card-premium">
              <h3 className="text-lg font-bold text-white mb-4">Асосий Маълумотлар</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-white/60">Серийный ракам</span>
                  <span className="text-white font-mono">{attraction.serialNumber}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/60">Йил</span>
                  <span className="text-white font-mono">{attraction.year}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/60">Жой</span>
                  <span className="text-white">{attraction.location}</span>
                </div>
                <div className="divider-premium" />
                <div className="flex items-center justify-between">
                  <span className="text-white/60">Охирги инспекция</span>
                  <span className="text-green-400">{attraction.lastInspection}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/60">Кейинги инспекция</span>
                  <span className="text-neon-blue">{attraction.nextInspection}</span>
                </div>
              </div>
            </div>

            {/* QR Code */}
            <div className="card-premium text-center">
              <div className="flex items-center gap-2 mb-4">
                <QrCode className="w-5 h-5 text-gold" />
                <h3 className="text-lg font-bold text-white">QR Паспорт</h3>
              </div>
              <div className="w-32 h-32 mx-auto bg-white rounded-xl p-2 mb-4">
                <div className="w-full h-full bg-black rounded-lg flex items-center justify-center">
                  <QrCode className="w-16 h-16 text-white" />
                </div>
              </div>
              <p className="text-white/60 text-sm mb-4">Сканерлаб барча маълумотларни куринг</p>
              <Link to="/qr-passport" className="btn-outline w-full">
                Паспортни очиш
              </Link>
            </div>

            {/* Certificates */}
            <div className="card-premium">
              <div className="flex items-center gap-2 mb-4">
                <FileText className="w-5 h-5 text-gold" />
                <h3 className="text-lg font-bold text-white">Сертификатлар</h3>
              </div>
              <div className="space-y-3">
                {attraction.certificates.map((cert, i) => (
                  <div key={i} className="glass rounded-xl p-3 flex items-center justify-between">
                    <div>
                      <div className="text-white font-medium text-sm">{cert.type}</div>
                      <div className="text-white/40 text-xs">{cert.expiry}</div>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      cert.status === 'valid' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {cert.status === 'valid' ? 'Яроқли' : 'Тугаллайди'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="card-premium">
              <h3 className="text-lg font-bold text-white mb-4">Амаллар</h3>
              <div className="space-y-3">
                <button className="btn-primary w-full flex items-center justify-center gap-2">
                  <Clock className="w-4 h-4" />
                  Инспекция утказиш
                </button>
                <button className="btn-outline w-full flex items-center justify-center gap-2">
                  <Video className="w-4 h-4" />
                  Видео юклаш
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}