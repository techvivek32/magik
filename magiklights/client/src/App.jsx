import React from 'react';
import Navbar from './components/layout/Navbar';
import Hero from './components/home/Hero';
import Solutions from './components/home/Solutions';
import Features from './components/home/Features';
import Products from './components/home/Products';
import BlogUpdates from './components/home/BlogUpdates';
import ProductRange from './components/home/ProductRange';
import ProductShowcase from './components/home/ProductShowcase';
import InfoCalculators from './components/home/InfoCalculators';
import WhyChooseUs from './components/home/WhyChooseUs';
import Footer from './components/layout/Footer';
import AnimatedBorderline from './components/ui/AnimatedBorderline';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Solutions />
        <div style={{ marginTop: '-40px', marginBottom: '40px' }}>
          <AnimatedBorderline />
        </div>
        <Features />
        <WhyChooseUs />
        <AnimatedBorderline />
        <Products />
        <BlogUpdates />
        <AnimatedBorderline />
        <ProductRange />
        <ProductShowcase />
        <InfoCalculators />
      </main>
      <Footer />
    </div>
  );
}

export default App;
