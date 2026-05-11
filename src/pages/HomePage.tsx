import { Link } from 'react-router-dom';
import { ArrowRight, Shield, QrCode, Bot, Sparkles, Zap, CheckCircle, FileText, Video, Settings } from 'lucide-react';

const features = [
  {
    icon: QrCode,
    title: 'QR Паспорт',
    description: 'Хар аттракцион электрон паспортли. QR код оркали текширилади.',
    color: 'gold',
  },
  {
    icon: Shield,
    title: 'Техник Курик',
    description: 'Инспекция тарихи сакланади. Хавфсизлик кафолатланган.',
    color: 'neon-blue',
  },
  {
    icon: Bot,
    title: 'Telegram Бот',
    description: '@FunMasterHR_UzBot оркали осон бошkarиш.',
    color: 'gold',
  },
  {
    icon: Sparkles,
    title: 'AI Медиа',
    description: 'Автоматик реклама, видео ва постлар яратиш.',
    color: 'neon-blue',
  },
];

const stats = [
  { value: '150+', label: 'Аттракцион' },
  { value: '24/7', label: 'Мониторинг' },
  { value: '12', label: 'Инспектор' },
  { value: '100%', label: 'Хавфсизлик' },
];

const modules = [
  {
    icon: FileText,
    title: 'Сайт',
    description: 'FUNMASTER веб-сайт',
    status: 'active',
    color: 'gold',
  },
  {
    icon: Settings,
    title: 'Админ Панель',
    description: 'Бошкарув тизими',
    status: 'active',
    color: 'neon-blue',
  },
  {
    icon: Bot,
    title: 'Telegram Бот',
    description: '@FunMasterHR_UzBot',
    status: 'active',
    color: 'gold',
  },
  {
    icon: QrCode,
    title: 'QR Паспорт',
    description: 'Электрон идентификация',
    status: 'active',
    color: 'neon-blue',
  },
  {
    icon: Video,
    title: 'AI Медиа',
    description: 'Контент яратиш',
    status: 'soon',
    color: 'gold',
  },
  {
    icon: Zap,
    title: 'Мобил Илова',
    description: 'iOS / Android',
    status: 'soon',
    color: 'neon-blue',
  },
];

export default function HomePage() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          {/* Grid Pattern */}
          <div className="absolute inset-0 grid-bg" />
          {/* Gradient Orbs */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-blue/10 rounded-full blur-3xl animate-pulse delay-200" />
          {/* Honeycomb */}
          <div className="absolute inset-0 honeycomb-bg opacity-20" />
        </div>

        {/* Content */}
        <div className="container mx-auto px-6 relative z-10 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-8 animate-fade-in">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-sm text-white/70">Система фаол</span>
          </div>

          {/* Main Title */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 animate-slide-up">
            <span className="text-gradient-gold">AN-NAHL</span>
            <br />
            <span className="text-white">ECOSYSTEM</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-white/60 mb-12 max-w-2xl mx-auto animate-slide-up delay-100">
            Узбекистондаги аттракционлар ягона базаси.
            <br />
            Хавфсизлик ва сифат стандартлари.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up delay-200">
            <Link
              to="/attractions"
              className="flex items-center gap-2 px-8 py-4 bg-gradient-gold text-black font-bold rounded-lg hover:shadow-gold transition-all duration-300 hover:scale-105"
            >
              Аттракционлар
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/admin"
              className="flex items-center gap-2 px-8 py-4 border-2 border-gold text-gold font-bold rounded-lg hover:bg-gold/10 transition-all duration-300"
            >
              Админ Панель
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 animate-slide-up delay-300">
            {stats.map((stat, i) => (
              <div key={i} className="glass-dark rounded-xl p-6">
                <div className="text-3xl md:text-4xl font-bold text-gradient-gold mb-2">{stat.value}</div>
                <div className="text-sm text-white/60">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-gold rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 relative">
        <div className="absolute inset-0 honeycomb-bg" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-gradient-gold">Тизим</span> <span className="text-white">Имкониятлари</span>
            </h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              Бу факат оддий сайт эмас - катта экотизим
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <div
                key={i}
                className="card-premium group hover:scale-105 transition-transform duration-300"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                  feature.color === 'gold'
                    ? 'bg-gold/20 text-gold'
                    : 'bg-neon-blue/20 text-neon-blue'
                }`}>
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-gold transition-colors">
                  {feature.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modules Section */}
      <section className="py-24 relative bg-black-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-white">Тизим</span> <span className="text-gradient-gold">Модуллари</span>
            </h2>
            <p className="text-white/60 text-lg">
              Барча модуллар биргаликда ишлайди
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((module, i) => (
              <div key={i} className="card-gradient group">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    module.color === 'gold'
                      ? 'bg-gold/20 text-gold'
                      : 'bg-neon-blue/20 text-neon-blue'
                  }`}>
                    <module.icon className="w-6 h-6" />
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    module.status === 'active'
                      ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                      : 'bg-gold/20 text-gold border border-gold/30'
                  }`}>
                    {module.status === 'active' ? 'Фаол' : 'Тез келади'}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-gold transition-colors">
                  {module.title}
                </h3>
                <p className="text-white/60 text-sm">{module.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QR Passport Preview */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="badge-gold mb-4 inline-block">QR Паспорт</span>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="text-white">Хар аттракцион</span>
                <br />
                <span className="text-gradient-gold">Электрон Паспортли</span>
              </h2>
              <p className="text-white/60 text-lg mb-8 leading-relaxed">
                QR код сканерлаб, аттракционнинг тул батафсил маълумотларини куринг:
                техник холат, инспекция тарихи, сертификатлар ва сервис маълумотлари.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  'Техник спецификациялар',
                  'Сертификатлар ва лицензиялар',
                  'Инспекция ва сервис тарихи',
                  'Фото ва видео материаллар',
                  'GPS координаталари',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-gold flex-shrink-0" />
                    <span className="text-white/70">{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/qr-passport"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-gold text-black font-semibold rounded-lg hover:shadow-gold transition-all duration-300"
              >
                Баттафсил
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* QR Preview Card */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-gold/20 to-neon-blue/20 rounded-3xl blur-3xl" />
              <div className="relative glass-dark rounded-3xl p-8 text-center">
                <div className="w-48 h-48 mx-auto mb-6 bg-white rounded-2xl p-4 flex items-center justify-center">
                  {/* QR Code Placeholder */}
                  <div className="w-full h-full bg-black rounded-lg flex items-center justify-center">
                    <div className="grid grid-cols-5 gap-1 p-4">
                      {Array.from({ length: 25 }).map((_, i) => (
                        <div
                          key={i}
                          className={`w-3 h-3 ${Math.random() > 0.5 ? 'bg-black' : 'bg-white'}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Roller Coaster "Thunder"</h3>
                <p className="text-white/60 text-sm mb-4">Модель: RC-2000 | Завод: Vekoma</p>
                <div className="flex items-center justify-center gap-4">
                  <span className="badge-green">Фаол</span>
                  <span className="text-white/40 text-sm">ID: ATT-001</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-neon-blue/5" />
          <div className="absolute inset-0 honeycomb-bg" />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-white">Бошлашга</span> <span className="text-gradient-gold">Таёқми?</span>
          </h2>
          <p className="text-white/60 text-lg mb-8 max-w-xl mx-auto">
            Бу сизни оддий сотувчидан катта компания даражасига олиб чикади.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/admin"
              className="flex items-center gap-2 px-8 py-4 bg-gradient-gold text-black font-bold rounded-lg hover:shadow-gold transition-all duration-300 hover:scale-105"
            >
              Админ Панельга кириш
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/attractions"
              className="flex items-center gap-2 px-8 py-4 border-2 border-neon-blue text-neon-blue font-bold rounded-lg hover:bg-neon-blue/10 transition-all duration-300"
            >
              Аттракционларни куриш
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}