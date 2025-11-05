'use client';
import Image from 'next/image';
import { SnowEffect } from '../components/SnowEffect';
import '../styles/snow.css';
import '../styles/animations.css';
import '../styles/fonts.css';
import '../styles/text.css';
import { motion } from 'framer-motion';

export const Hero = () => (
  <section className="relative flex flex-col items-center justify-center text-center min-h-screen overflow-hidden">
    {/* Imagen de fondo */}
    <Image
      src="/pueblo.jpg"
      alt="Fondo de pantalla"
      fill
      className="object-cover z-0"
      priority
    />
    {/* Overlay oscuro */}
    <div className="absolute inset-0 bg-black/60 z-10 pointer-events-none" />
    {/* Nieve sobre el fondo y overlay, debajo del contenido principal */}
    <div className="absolute inset-0 z-20 pointer-events-none">
      <SnowEffect />
    </div>
    <motion.div
      initial={{ y: -50 }}
      animate={{
        y: [0, -20, 0],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      className="mb-8 z-30"
    >
      <h1 className="text-[100px] font-bold text-white christmas-font tracking-wider drop-shadow-2xl">
        Christmas Ireland
      </h1>
    </motion.div>
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      className="z-30"
    >
      <Image
        src="/giphy.gif"
        width={250}
        height={250}
        className=""
        alt="Christmas in Ireland"
        priority
      />
    </motion.div>
  </section>
);
