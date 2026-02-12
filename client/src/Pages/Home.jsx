import React from 'react'
import Navbar from '../Components/Navbar'
import Hero from '../Components/Hero';
import AiTools from '../Components/AiTools';
import Testimonial from '../Components/Testimonial';
import Plan from '../Components/Plan'
import Footer from '../Components/Footer';
import Sidebar from '../Components/Sidebar';

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero/>
      <AiTools/>
      <Testimonial/>
      <Plan/>
      <Footer/>
    </>
  );
};

export default Home
