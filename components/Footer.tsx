import React from 'react';
import { Sparkles } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 border-t border-gray-800">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <div className="flex items-center space-x-3 mb-4 md:mb-0 group">
            <div className="bg-gradient-to-br from-primary-400 to-primary-600 p-2 rounded-lg text-white shadow-lg transform group-hover:rotate-12 transition-transform duration-300">
              <Sparkles size={24} strokeWidth={2.5} />
            </div>
            <span className="text-2xl font-bold text-white">Будет<span className="text-primary-500">Чисто</span></span>
          </div>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition-colors">Главная</a>
            <a href="#services" className="hover:text-white transition-colors">Услуги</a>
            <a href="#contact" className="hover:text-white transition-colors">Контакты</a>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center md:text-left text-sm text-gray-500 flex flex-col md:flex-row justify-between items-center">
          <p>© {new Date().getFullYear()} Будет Чисто. Все права защищены.</p>
          <p className="mt-2 md:mt-0">Сделано с любовью к чистоте</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;