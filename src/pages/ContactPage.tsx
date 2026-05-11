import { useState } from 'react';
import { Send, MapPin, Phone, Mail, Clock, CheckCircle } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen py-24">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-black mb-4">
            <span className="text-gradient-gold">Богланиш</span>
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Саволларингиз борми? Биз билан богланинг
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="card-premium">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">Манзил</h3>
                  <p className="text-white/60">Тошкент шахри, Юнусобод тумани, Амира Темур кўчаси, 105-уй</p>
                </div>
              </div>
            </div>

            <div className="card-premium">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-neon-blue/20 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-neon-blue" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">Телефон</h3>
                  <p className="text-white/60">+998 71 123 45 67</p>
                  <p className="text-white/60">+998 71 234 56 78</p>
                </div>
              </div>
            </div>

            <div className="card-premium">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">Email</h3>
                  <p className="text-white/60">info@annahl.uz</p>
                  <p className="text-white/60">support@annahl.uz</p>
                </div>
              </div>
            </div>

            <div className="card-premium">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-neon-blue/20 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-neon-blue" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">Иш вақти</h3>
                  <p className="text-white/60">Душанба - Жума: 09:00 - 18:00</p>
                  <p className="text-white/60">Шанба: 10:00 - 16:00</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="card-premium">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-green-500/20 flex items-center justify-center">
                  <CheckCircle className="w-10 h-10 text-green-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Юборилди!</h3>
                <p className="text-white/60 mb-6">Сизнинг мурожаатингиз муваффақиятли юборилди. Тез орада сиз билан богланамиз.</p>
                <button onClick={() => setSubmitted(false)} className="btn-outline">
                  Янги мурожаат
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-white/60 text-sm mb-2">Исм</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="input-premium"
                    placeholder="Исмингизни киритинг"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white/60 text-sm mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="input-premium"
                      placeholder="email@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-white/60 text-sm mb-2">Телефон</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="input-premium"
                      placeholder="+998 XX XXX XX XX"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-white/60 text-sm mb-2">Мавзу</label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="input-premium"
                  >
                    <option value="">Танланг...</option>
                    <option value="sales">Сотув бўйича</option>
                    <option value="support">Техник ёрдам</option>
                    <option value="partnership">Хамкорлик</option>
                    <option value="other">Бошка</option>
                  </select>
                </div>

                <div>
                  <label className="block text-white/60 text-sm mb-2">Хабар</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="input-premium resize-none"
                    placeholder="Хабарингизни ёзинг..."
                  />
                </div>

                <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                  <Send className="w-4 h-4" />
                  Юбориш
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="mt-16">
          <div className="card-premium">
            <div className="h-80 bg-black-100 rounded-xl flex items-center justify-center">
              <div className="text-center text-white/40">
                <MapPin className="w-12 h-12 mx-auto mb-4" />
                <p>Xarita bu yerda бўлади</p>
                <p className="text-sm">Google Maps интеграцияси</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}