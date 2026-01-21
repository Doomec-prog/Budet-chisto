import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1584622050111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
          alt="Clean modern interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 via-gray-900/50 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 pt-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-primary-500/20 border border-primary-500 text-primary-300 font-medium text-sm mb-6 backdrop-blur-sm">
              Клининг в Алматы
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
              Будет Чисто
              <span className="block text-primary-400 mt-2">Без компромиссов</span>
            </h1>
            <p className="text-xl text-gray-200 mb-8 leading-relaxed max-w-2xl">
              Профессиональная уборка и химчистка любой площади с гарантией результата. 
              Мы создаем атмосферу уюта и свежести в вашем доме или офисе.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#contact"
                className="px-8 py-4 bg-primary-500 hover:bg-primary-600 text-white rounded-xl font-bold text-lg transition-all shadow-[0_0_20px_rgba(20,184,166,0.5)] hover:shadow-[0_0_30px_rgba(20,184,166,0.7)] text-center"
              >
                Оставить заявку
              </a>
              <a 
                href="#services"
                className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/30 rounded-xl font-bold text-lg transition-all backdrop-blur-sm text-center"
              >
                Наши услуги
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative floating elements */}
      <motion.div 
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 4 }}
        className="absolute bottom-10 right-10 z-10 hidden md:block"
      >
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 max-w-xs">
          <p className="text-white font-semibold">"Чистота — залог успеха вашего бизнеса"</p>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;