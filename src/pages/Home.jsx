import React from 'react'
import Nav from '../components/Nav'
import Hero from '../components/Hero'
import About from '../components/About'
import PropertyListings from '../components/PropertyListings'
const Home = () => {
  return (
    <div>
      <Nav/>
      <Hero/>
      <About/>
      <PropertyListings/>
    </div>
  )
}

export default Home