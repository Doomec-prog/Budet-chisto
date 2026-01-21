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
          className="w-full h-full object-cover scale-105 animate-[pulse_20s_ease-in-out_infinite]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/60 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 pt-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center space-x-2 py-1 px-3 rounded-full bg-white/10 border border-white/20 text-primary-300 font-medium text-sm mb-6 backdrop-blur-md"
            >
              <span className="w-2 h-2 rounded-full bg-primary-400 animate-pulse"></span>
              <span>Клининг №1 в Алматы</span>
            </motion.div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
              Будет Чисто
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-300 to-white mt-2">
                Без компромиссов
              </span>
            </h1>
            
            <p className="text-xl text-gray-200 mb-8 leading-relaxed max-w-2xl border-l-4 border-primary-500 pl-4">
              Профессиональная уборка и химчистка любой площади с гарантией результата. 
              Мы создаем атмосферу уюта и свежести в вашем доме или офисе.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#contact"
                className="group relative px-8 py-4 bg-primary-500 text-white rounded-xl font-bold text-lg overflow-hidden shadow-[0_0_20px_rgba(20,184,166,0.5)] transition-all hover:shadow-[0_0_30px_rgba(20,184,166,0.7)] hover:scale-105"
              >
                <span className="relative z-10">Оставить заявку</span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-primary-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                {/* Shine effect */}
                <div className="absolute top-0 -left-[100%] w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent transform skew-x-12 transition-all duration-1000 group-hover:left-[100%]"></div>
              </a>
              <a 
                href="#services"
                className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/20 rounded-xl font-bold text-lg transition-all backdrop-blur-sm text-center hover:bg-white/20"
              >
                Наши услуги
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative floating elements */}
      <motion.div 
        animate={{ y: [0, -15, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        className="absolute bottom-10 right-10 z-10 hidden md:block"
      >
        <div className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl border border-white/20 max-w-xs shadow-2xl">
          <div className="flex items-center space-x-3 mb-2">
             <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full bg-gray-300 border-2 border-white"></div>
                <div className="w-8 h-8 rounded-full bg-gray-400 border-2 border-white"></div>
                <div className="w-8 h-8 rounded-full bg-gray-500 border-2 border-white flex items-center justify-center text-xs text-white">99+</div>
             </div>
             <span className="text-white text-sm font-medium">Довольных клиентов</span>
          </div>
          <p className="text-gray-200 text-sm">"Чистота — залог успеха вашего бизнеса"</p>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;