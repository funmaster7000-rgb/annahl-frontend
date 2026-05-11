import { Shield, Award, CheckCircle, Calendar, AlertTriangle, FileText } from 'lucide-react';

const certificates = [
  {
    name: 'ISO 9001:2015',
    description: 'Сифат бошкарув тизими сертификати',
    issuer: 'Bureau Veritas',
    validFrom: '2022-01-01',
    validTo: '2025-12-31',
    status: 'valid',
    scope: 'Аттракционлар урнатиш ва техник хизмат',
  },
  {
    name: 'ISO 45001:2018',
    description: 'Хавфсизлик ва соглик бошкаруви',
    issuer: 'TUV Rheinland',
    validFrom: '2023-03-15',
    validTo: '2026-03-14',
    status: 'valid',
    scope: 'Техник хизмат ва хавфсизлик назорати',
  },
  {
    name: 'EU Machinery Directive',
    description: 'Европа иттифоки машина директиваси',
    issuer: 'CE Certification',
    validFrom: '2021-06-01',
    validTo: '2026-05-31',
    status: 'valid',
    scope: 'Аттракционлар ишлаб чикариш ва урнатиш',
  },
  {
    name: 'UZ Standard 951',
    description: 'Узбекистон давлат стандарти',
    issuer: 'Узстандарт',
    validFrom: '2024-01-01',
    validTo: '2024-12-31',
    status: 'expiring',
    scope: 'Барча турдаги аттракционлар',
  },
  {
    name: 'TUV Safety Certificate',
    description: 'Техник хавфсизлик сертификати',
    issuer: 'TUV SUD',
    validFrom: '2023-08-01',
    validTo: '2025-07-31',
    status: 'valid',
    scope: 'Роллеркостер ва юкок тезликдаги аттракционлар',
  },
  {
    name: 'Environmental ISO 14001',
    description: 'Мухит мухофазаси сертификати',
    issuer: 'SGS',
    validFrom: '2024-02-01',
    validTo: '2027-01-31',
    status: 'valid',
    scope: 'Барча операциялар',
  },
];

export default function CertificatesPage() {
  return (
    <div className="min-h-screen py-24">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gold/20 mb-6">
            <Shield className="w-10 h-10 text-gold" />
          </div>
          <h1 className="text-5xl md:text-6xl font-black mb-4">
            <span className="text-gradient-gold">Сертификатлар</span>
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Халкаро ва маҳаллий стандартларга мувофик сертификацияланган
          </p>
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, i) => (
            <div key={i} className="card-premium">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center">
                  <Award className="w-6 h-6 text-gold" />
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  cert.status === 'valid' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                }`}>
                  {cert.status === 'valid' ? 'Яроқли' : 'Тугаллайди'}
                </span>
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-white mb-2">{cert.name}</h3>
              <p className="text-white/60 text-sm mb-4">{cert.description}</p>

              {/* Details */}
              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm">
                  <FileText className="w-4 h-4 text-white/40" />
                  <span className="text-white/60">Чикарувчи:</span>
                  <span className="text-white">{cert.issuer}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="w-4 h-4 text-white/40" />
                  <span className="text-white/60">Муддат:</span>
                  <span className="text-white">{cert.validFrom} - {cert.validTo}</span>
                </div>
              </div>

              {/* Scope */}
              <div className="pt-4 border-t border-white/10">
                <span className="text-white/40 text-xs mb-2 block">Кўлам</span>
                <p className="text-white/70 text-sm">{cert.scope}</p>
              </div>

              {/* Expiration Warning */}
              {cert.status === 'expiring' && (
                <div className="mt-4 p-3 bg-yellow-500/10 rounded-xl border border-yellow-500/30 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-yellow-400 flex-shrink-0" />
                  <span className="text-yellow-400 text-xs">Сертификат тез орада тугалланади</span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          <div className="card-gradient text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gold/20 flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-gold" />
            </div>
            <div className="text-3xl font-bold text-white mb-2">6</div>
            <div className="text-white/60">Жами сертификатлар</div>
          </div>
          <div className="card-gradient text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-green-500/20 flex items-center justify-center">
              <Shield className="w-8 h-8 text-green-400" />
            </div>
            <div className="text-3xl font-bold text-white mb-2">5</div>
            <div className="text-white/60">Яроқли сертификатлар</div>
          </div>
          <div className="card-gradient text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-yellow-500/20 flex items-center justify-center">
              <AlertTriangle className="w-8 h-8 text-yellow-400" />
            </div>
            <div className="text-3xl font-bold text-white mb-2">1</div>
            <div className="text-white/60">Тез орада тугаллайди</div>
          </div>
        </div>
      </div>
    </div>
  );
}