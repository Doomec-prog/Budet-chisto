import React, { useState } from 'react';
import { CONTACT_INFO } from '../constants';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', phone: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
      setFormState({ name: '', phone: '' });
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="container mx-auto px-4">
        <div className="bg-primary-50 rounded-[3rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          
          {/* Contact Info Side */}
          <div className="lg:w-1/2 p-10 lg:p-16 bg-gradient-to-br from-primary-600 to-primary-800 text-white relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-4xl font-extrabold mb-8">Контакты</h2>
              <p className="text-primary-100 mb-12 text-lg">
                Готовы сделать ваш мир чище? Свяжитесь с нами любым удобным способом или оставьте заявку.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="bg-white/20 p-3 rounded-xl">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h3 className="text-primary-200 text-sm font-semibold uppercase tracking-wider">Телефон</h3>
                    <p className="text-2xl font-bold">{CONTACT_INFO.phone}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-white/20 p-3 rounded-xl">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3 className="text-primary-200 text-sm font-semibold uppercase tracking-wider">Почта</h3>
                    <p className="text-xl font-medium">{CONTACT_INFO.email}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-white/20 p-3 rounded-xl">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="text-primary-200 text-sm font-semibold uppercase tracking-wider">Адрес</h3>
                    <p className="text-xl font-medium">{CONTACT_INFO.address}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative circle */}
            <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
          </div>

          {/* Form Side */}
          <div className="lg:w-1/2 p-10 lg:p-16 bg-white">
            <div className="max-w-md mx-auto">
              <h3 className="text-3xl font-bold text-gray-900 mb-8">Оставить заявку</h3>
              
              {isSubmitted ? (
                <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-green-50 border border-green-200 text-green-800 p-6 rounded-2xl text-center"
                >
                    <h4 className="font-bold text-xl mb-2">Спасибо за заявку!</h4>
                    <p>Мы свяжемся с вами в ближайшее время.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Ваше имя</label>
                    <input
                        type="text"
                        required
                        className="w-full px-6 py-4 rounded-xl bg-gray-50 border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all"
                        placeholder="Иван Иванов"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    />
                    </div>
                    <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Номер телефона</label>
                    <input
                        type="tel"
                        required
                        className="w-full px-6 py-4 rounded-xl bg-gray-50 border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all"
                        placeholder="+7 (000) 000-00-00"
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                    />
                    </div>
                    <button
                    type="submit"
                    className="w-full bg-gray-900 hover:bg-gray-800 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transform active:scale-95"
                    >
                    <span>Отправить</span>
                    <Send size={18} />
                    </button>
                    <p className="text-xs text-gray-400 text-center mt-4">
                        Нажимая кнопку, вы соглашаетесь с условиями обработки персональных данных.
                    </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;