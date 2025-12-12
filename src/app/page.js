// import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '@/components/nav/navBar'
// import Footer from '@/components/footer/footer';
import Heroinformation from '@/components/homePageComponents/hero/heroInformation';
import Carousel from '@/components/homePageComponents/carrusel/carrusel';
import MangaGrid from '@/components/homePageComponents/gridManga/gridManga';
import SectionDivider from '@/components/ui/sectionDivider/sectionDivider';



export default async function HomePage() {
  return (
    <div className="min-h-screen bg-black">
      {/* <Navbar /> */}
      <Heroinformation />
      <SectionDivider title="Más Vendidos" />
      <Carousel />
      <SectionDivider title="Catálogo Completo" />
      <MangaGrid />
      {/* <Footer /> */}
    </div>
  );
}
