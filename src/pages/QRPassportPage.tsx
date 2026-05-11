import { useState } from 'react';
import { Scan, QrCode, FileText, Shield, CheckCircle, AlertTriangle, Clock, MapPin, Camera, Download } from 'lucide-react';

const sampleAttractions = [
  {
    id: 'ATT-001',
    name: 'Roller Coaster "Thunder"',
    status: 'verified',
    lastScan: '2024-05-15 14:30',
    location: 'Tashkent Park',
    safety: '98%',
  },
  {
    id: 'ATT-002',
    name: 'Ferris Wheel "Sky Eye"',
    status: 'verified',
    lastScan: '2024-05-14 10:15',
    location: 'Samarkand Central',
    safety: '100%',
  },
  {
    id: 'ATT-003',
    name: 'Drop Tower "Free Fall"',
    status: 'warning',
    lastScan: '2024-05-13 16:45',
    location: 'Bukhara Park',
    safety: '85%',
  },
];

export default function QRPassportPage() {
  const [isScanning, setIsScanning] = useState(false);
  const [scannedCode, setScannedCode] = useState<string | null>(null);

  const handleScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setScannedCode('ATT-001');
    }, 2000);
  };

  return (
    <div className="min-h-screen py-24">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-black mb-4">
            <span className="text-gradient-gold">QR</span> <span className="text-white">Паспорт</span>
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            QR код сканерлаб, аттракционнинг тул батафсил маълумотларини куринг
          </p>
        </div>

        {/* Scanner Section */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="card-gradient p-8 text-center">
            <div className="relative w-64 h-64 mx-auto mb-6">
              {/* Scanner Frame */}
              <div className={`absolute inset-0 border-4 rounded-3xl transition-all duration-300 ${
                isScanning ? 'border-gold animate-pulse' : 'border-white/20'
              }`}>
                {/* Corner markers */}
                <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-gold rounded-tl-2xl" />
                <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-gold rounded-tr-2xl" />
                <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-gold rounded-bl-2xl" />
                <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-gold rounded-br-2xl" />
              </div>

              {/* Scan Line */}
              {isScanning && (
                <div className="absolute left-4 right-4 h-1 bg-gradient-to-r from-transparent via-gold to-transparent animate-pulse" />
              )}

              {/* Icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                {isScanning ? (
                  <Scan className="w-20 h-20 text-gold animate-pulse" />
                ) : (
                  <QrCode className="w-20 h-20 text-white/30" />
                )}
              </div>
            </div>

            <button
              onClick={handleScan}
              disabled={isScanning}
              className={`btn-primary inline-flex items-center gap-2 px-8 py-4 ${
                isScanning ? 'opacity-50' : ''
              }`}
            >
              <Scan className="w-5 h-5" />
              {isScanning ? 'Сканерланяпти...' : 'QR код сканерлаш'}
            </button>
          </div>
        </div>

        {/* Result Section */}
        {scannedCode && (
          <div className="max-w-4xl mx-auto mb-12 animate-slide-up">
            <div className="card-premium">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">QR код аникланди</h2>
                  <p className="text-white/60 text-sm">ATT-001 - Roller Coaster "Thunder"</p>
                </div>
              </div>

              {/* Passport Data */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="glass rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <FileText className="w-4 h-4 text-gold" />
                    <span className="text-white/60 text-sm">Техник маълумотлар</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-white/40">Модель:</span>
                      <span className="text-white">RC-2000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/40">Завод:</span>
                      <span className="text-white">Vekoma</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/40">Тезлик:</span>
                      <span className="text-white">120 km/h</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/40">Баландлик:</span>
                      <span className="text-white">45m</span>
                    </div>
                  </div>
                </div>

                <div className="glass rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Shield className="w-4 h-4 text-gold" />
                    <span className="text-white/60 text-sm">Хавфсизлик</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-white/40">Хавфсизлик:</span>
                      <span className="text-green-400">98%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/40">Охирги текширув:</span>
                      <span className="text-white">2024-05-15</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/40">Кейинги:</span>
                      <span className="text-neon-blue">2024-08-15</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/40">Статус:</span>
                      <span className="badge-green">Фаол</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 mt-6">
                <button className="btn-outline flex-1 flex items-center justify-center gap-2">
                  <Download className="w-4 h-4" />
                  Паспортни юклаш
                </button>
                <button className="btn-primary flex-1 flex items-center justify-center gap-2">
                  <Camera className="w-4 h-4" />
                  Техник текширув
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Recent Scans */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-6">Охирги сканерлар</h2>
          <div className="space-y-4">
            {sampleAttractions.map((att, i) => (
              <div key={i} className="card-gradient flex items-center gap-4 p-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  att.status === 'verified' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                }`}>
                  {att.status === 'verified' ? <CheckCircle className="w-6 h-6" /> : <AlertTriangle className="w-6 h-6" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-white font-bold">{att.name}</span>
                    <span className="badge-blue text-xs">{att.id}</span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-white/60">
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {att.location}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {att.lastScan}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`font-bold ${
                    parseInt(att.safety) >= 95 ? 'text-green-400' : 'text-yellow-400'
                  }`}>{att.safety}</div>
                  <div className="text-white/40 text-xs">хавфсизлик</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* How It Works */}
        <div className="max-w-4xl mx-auto mt-16">
          <h2 className="text-2xl font-bold text-white text-center mb-8">Қандай ишлайди</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gold/20 flex items-center justify-center">
                <span className="text-2xl font-bold text-gold">1</span>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">QR сканерлаш</h3>
              <p className="text-white/60 text-sm">Аттракцион устидаги QR кодни сканерланг</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-neon-blue/20 flex items-center justify-center">
                <span className="text-2xl font-bold text-neon-blue">2</span>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Маълумотлар</h3>
              <p className="text-white/60 text-sm">Барча техник ва хавфсизлик маълумотлари чиқади</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-green-500/20 flex items-center justify-center">
                <span className="text-2xl font-bold text-green-400">3</span>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Текширув</h3>
              <p className="text-white/60 text-sm">Техник текширув утказинг ва натижасини сакланг</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}