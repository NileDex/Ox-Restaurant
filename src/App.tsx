/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Highlights from './components/Highlights';
import Menu from './components/Menu';
import Experience from './components/Experience';
import Reviews from './components/Reviews';
import Amenities from './components/Amenities';
import Hours from './components/Hours';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="bg-dark min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Highlights />
        <Menu />
        <Experience />
        <Reviews />
        <Amenities />
        <Hours />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
