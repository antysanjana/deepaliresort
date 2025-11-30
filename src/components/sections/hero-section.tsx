'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Camera, ChevronRight, Heart, Star, Sparkles } from 'lucide-react';

export function HeroSection() {
  const { scrollYProgress } = useScroll();
  const yRange = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 lg:pt-20"
    >
      <motion.div style={{ y: yRange }} className="absolute inset-0 z-0">
        {/* Video Background */}
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover"
          onError={(e) => console.log('Video error:', e)}
          onLoadStart={() => console.log('Video loading started')}
          onCanPlay={() => console.log('Video can play')}
          onPlay={() => console.log('Video playing')}
        >
          <source src="/hero-placeholder-video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Blue backdrop effect for better video quality */}
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-900/30 via-zinc-800/10 to-zinc-900/20" />

        {/* Dark Mode Overlay - Darker gradient background */}
        <div className="opacity-80">
          <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/60 to-black/90  " />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-black/70  " />
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-transparent to-transparent  " />
        </div>

        {/* Additional blue tint for better video quality */}
        <div className="absolute inset-0 bg-zinc-900/5 dark:bg-zinc-900/20" />
      </motion.div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: 'spring' }}
            className="inline-flex items-center space-x-2 bg-white/20 dark:bg-black/20 backdrop-blur-md rounded-full px-6 py-3 mb-8 border border-white/30 dark:border-white/20"
          >
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-white">
              5-Star Luxury Resort
            </span>
            <Star className="h-4 w-4 text-primary" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-6 lg:mb-8 leading-tight px-4"
          >
            <span className="text-white">Experience</span>
            <span className="block text-primary-gradient animate-gradient-text">
              Luxury in Gazipur
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-lg sm:text-xl md:text-2xl mb-8 lg:mb-10 max-w-2xl lg:max-w-3xl mx-auto leading-relaxed opacity-90 font-light px-4 text-white/90"
          >
            Discover unparalleled comfort and hospitality at Deepali Resort,
            where every moment becomes a treasured memory in the heart of
            Bangladesh.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 lg:gap-6 justify-center items-center px-4"
          >
            <Button
              size="lg"
              className="bg-primary-gradient hover:bg-primary-gradient-hover text-white text-base sm:text-lg px-6 sm:px-8 lg:px-10 py-4 sm:py-5 lg:py-6 shadow-2xl hover:shadow-primary/25 transition-all duration-300 transform hover:-translate-y-1 w-full sm:w-auto"
            >
              <Heart className="mr-2 sm:mr-3 h-5 w-5 sm:h-6 sm:w-6" />
              Book Your Stay
              <ChevronRight className="ml-2 sm:ml-3 h-5 w-5 sm:h-6 sm:w-6" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="text-white border-white/30 hover:bg-white hover:text-primary text-base sm:text-lg px-6 sm:px-8 lg:px-10 py-4 sm:py-5 lg:py-6 bg-white/10 backdrop-blur-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 w-full sm:w-auto"
            >
              <Camera className="mr-2 sm:mr-3 h-5 w-5 sm:h-6 sm:w-6" />
              Virtual Tour
            </Button>
          </motion.div>

          {/* Floating elements for modern touch */}
          <motion.div
            className="absolute top-20 left-10 w-4 h-4 bg-primary rounded-full opacity-60"
            animate={{
              y: [0, -20, 0],
              opacity: [0.6, 1, 0.6],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <motion.div
            className="absolute top-40 right-20 w-3 h-3 bg-primary-light rounded-full opacity-60"
            animate={{
              y: [0, 15, 0],
              opacity: [0.6, 1, 0.6],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 1,
            }}
          />
          <motion.div
            className="absolute bottom-40 left-20 w-2 h-2 bg-primary-dark rounded-full opacity-60"
            animate={{
              y: [0, -10, 0],
              opacity: [0.6, 1, 0.6],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 2,
            }}
          />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 max-sm:hidden"
        animate={{
          y: [0, 10, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        onClick={() => {
          window.scrollTo({
            top: window.innerHeight,
            behavior: 'smooth',
          });
        }}
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <motion.div
            className="w-1 h-3 bg-white rounded-full mt-2"
            animate={{
              y: [0, 12, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>
      </motion.div>
    </section>
  );
}
