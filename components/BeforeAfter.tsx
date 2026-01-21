import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeftRight } from 'lucide-react';

const BeforeAfter: React.FC = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (event: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current) return;

    const { left, width } = containerRef.current.getBoundingClientRect();
    let clientX;

    if ('touches' in event) {
      clientX = event.touches[0].clientX;
    } else {
      clientX = (event as React.MouseEvent).clientX;
    }

    const position = ((clientX - left) / width) * 100;
    setSliderPosition(Math.min(100, Math.max(0, position)));
  };

  const onMouseDown = () => setIsDragging(true);
  const onMouseUp = () => setIsDragging(false);

  useEffect(() => {
    const handleGlobalMouseUp = () => setIsDragging(false);
    const handleGlobalMouseMove = (e: MouseEvent) => {
        if(isDragging && containerRef.current) {
             const { left, width } = containerRef.current.getBoundingClientRect();
             const position = ((e.clientX - left) / width) * 100;
             setSliderPosition(Math.min(100, Math.max(0, position)));
        }
    }

    window.addEventListener('mouseup', handleGlobalMouseUp);
    window.addEventListener('mousemove', handleGlobalMouseMove);
    return () => {
      window.removeEventListener('mouseup', handleGlobalMouseUp);
      window.removeEventListener('mousemove', handleGlobalMouseMove);
    };
  }, [isDragging]);


  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4"
          >
            Результат нашей работы
          </motion.h2>
          <p className="text-gray-600 text-lg">Потяните ползунок, чтобы увидеть разницу</p>
        </div>

        <motion.div 
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           className="relative w-full max-w-5xl mx-auto h-[400px] md:h-[600px] rounded-3xl overflow-hidden shadow-2xl cursor-col-resize select-none"
           ref={containerRef}
           onMouseDown={onMouseDown}
           onTouchMove={handleMove}
        >
          {/* Dirty Image (Before) - Background */}
          <img 
            src="https://images.unsplash.com/photo-1581578731117-104f2a41272c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" 
            alt="Clean Room" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md text-white px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider">
            Результат
          </div>

          {/* Clean Image (After) - Foreground with Clip Path */}
          <div 
            className="absolute inset-0 w-full h-full overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
          >
            <img 
              src="https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" 
              alt="Messy Room" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Darken the "before" image slightly to emphasize the clean one */}
            <div className="absolute inset-0 bg-amber-900/20 mix-blend-multiply"></div> 
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-gray-900 px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider">
              До уборки
            </div>
          </div>

          {/* Slider Handle */}
          <div 
            className="absolute top-0 bottom-0 w-1 bg-white cursor-col-resize z-20 shadow-[0_0_10px_rgba(0,0,0,0.5)]"
            style={{ left: `${sliderPosition}%` }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg text-primary-600">
              <ArrowLeftRight size={20} />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BeforeAfter;