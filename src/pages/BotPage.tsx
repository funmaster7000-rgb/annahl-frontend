import { useState } from 'react';
import { Bot, Send, MessageSquare, Users, Activity, CheckCircle, AlertTriangle, Phone, AtSign } from 'lucide-react';

const commands = [
  { command: '/start', description: 'Ботни бошлаш', usage: 1245 },
  { command: '/menu', description: 'Асосий меню', usage: 892 },
  { command: '/inspect', description: 'Инспекция бошлаш', usage: 567 },
  { command: '/scan', description: 'QR код сканерлаш', usage: 423 },
  { command: '/report', description: 'Авария хабари', usage: 156 },
  { command: '/help', description: 'Ёрдам', usage: 234 },
];

const recentMessages = [
  { id: 1, user: 'Alimov A.', message: 'Roller Coaster техник текширув тугаллади', time: '5 мин олдин', status: 'success' },
  { id: 2, user: 'Karimov B.', message: 'Ferris Wheel созламалари текширилди', time: '12 мин олдин', status: 'success' },
  { id: 3, user: 'Rahimov C.', message: 'Авария хабари - Drop Tower', time: '25 мин олдин', status: 'warning' },
  { id: 4, user: 'Sattorov D.', message: 'Инспекция搅拌 утказилди', time: '1 соат олдин', status: 'success' },
];

const stats = [
  { label: 'Жами фойдаланувчилар', value: '1,245', icon: Users, color: 'gold' },
  { label: 'Бунгунги хабарлар', value: '89', icon: MessageSquare, color: 'neon-blue' },
  { label: 'Инспекциялар', value: '45', icon: CheckCircle, color: 'green' },
  { label: 'Алармалар', value: '3', icon: AlertTriangle, color: 'yellow' },
];

export default function BotPage() {
  const [message, setMessage] = useState('');

  return (
    <div className="min-h-screen py-24">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-gold to-neon-blue p-1 mb-6">
            <div className="w-full h-full bg-black rounded-xl flex items-center justify-center">
              <Bot className="w-10 h-10 text-gold" />
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-black mb-4">
            <span className="text-gradient-gold">Telegram</span> <span className="text-white">Бот</span>
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            @FunMasterHR_UzBot - барча операцияларни бот оркали бошкаринг
          </p>
          <div className="mt-6">
            <a href="https://t.me/FunMasterHR_UzBot" target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center gap-2">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.295-.6.295-.002 0-.003 0-.005 0l.213-3.053 5.456-4.945c.24-.213-.054-.334-.373-.121l-6.869 4.326-2.96-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.832.941z"/>
              </svg>
              Ботни очиш
            </a>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, i) => (
            <div key={i} className="card-gradient text-center">
              <div className={`w-12 h-12 mx-auto mb-3 rounded-xl flex items-center justify-center ${
                stat.color === 'gold' ? 'bg-gold/20 text-gold' :
                stat.color === 'neon-blue' ? 'bg-neon-blue/20 text-neon-blue' :
                stat.color === 'green' ? 'bg-green-500/20 text-green-400' :
                'bg-yellow-500/20 text-yellow-400'
              }`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-white/60 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Commands */}
          <div className="card-premium">
            <h2 className="text-xl font-bold text-white mb-6">Бот Буйруқлари</h2>
            <div className="space-y-3">
              {commands.map((cmd, i) => (
                <div key={i} className="glass rounded-xl p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <code className="px-3 py-1 bg-gold/20 text-gold rounded-lg font-mono text-sm">{cmd.command}</code>
                    <span className="text-white/60 text-sm">{cmd.description}</span>
                  </div>
                  <span className="text-white/40 text-sm">{cmd.usage} marta</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Messages */}
          <div className="card-premium">
            <h2 className="text-xl font-bold text-white mb-6">Охирги Хабарлар</h2>
            <div className="space-y-4">
              {recentMessages.map((msg, i) => (
                <div key={i} className={`p-4 rounded-xl border ${
                  msg.status === 'success' ? 'border-green-500/30 bg-green-500/5' : 'border-yellow-500/30 bg-yellow-500/5'
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-gold" />
                      <span className="text-white font-medium">{msg.user}</span>
                    </div>
                    <span className="text-white/40 text-xs">{msg.time}</span>
                  </div>
                  <p className="text-white/70 text-sm">{msg.message}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-white text-center mb-8">Бот Имкониятлари</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: CheckCircle, title: 'Техник Инспекция', desc: 'Техник текширувни бот оркали утказиш' },
              { icon: AtSign, title: 'QR Код Сканерлаш', desc: 'QR код сканерлаб маълумотларни куриш' },
              { icon: AlertTriangle, title: 'Авария Хабарлари', desc: 'Авария холатларини дархол хабарлаш' },
              { icon: Phone, title: 'Клиент Мурожаати', desc: 'Клиентлардан келган мурожаатларни ишлаш' },
              { icon: Activity, title: 'Статус Мониторинг', desc: 'Барча аттракционлар холатини кузатиш' },
              { icon: MessageSquare, title: 'Тез Хабарлашиш', desc: 'Инспекторлар ортасида тез алоака' },
            ].map((feature, i) => (
              <div key={i} className="card-gradient">
                <feature.icon className="w-8 h-8 text-gold mb-4" />
                <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-white/60 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Test Message */}
        <div className="max-w-xl mx-auto mt-12">
          <div className="card-premium">
            <h3 className="text-lg font-bold text-white mb-4">Тест Хабар Юбориш</h3>
            <div className="flex gap-3">
              <input
                type="text"
                placeholder="Ботга хабар юбориш..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="input-premium flex-1"
              />
              <button className="btn-primary flex items-center gap-2">
                <Send className="w-4 h-4" />
                Юбориш
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}