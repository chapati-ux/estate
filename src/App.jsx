import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import PropertyDetail from './components/PropertyDetail'
import PropertyListings from './components/PropertyListings'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ContactUs from './pages/ContactUs'
import FloatingContact from './components/FloatingContact'
import AllProperties from './pages/AllProperties'
import WhyChooseUs from './components/WhyChooseUs'
function App() {
  return (
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <About />
              <PropertyListings/>
              <WhyChooseUs/>
              <Testimonials/>
              <Contact/>
            </>
          }
        />
        <Route path="/listing/:id" element={<PropertyDetail />} />
        <Route path="/contact" element={<ContactUs/>} />
<Route path="/properties" element={<AllProperties />} />

      </Routes>
                    <Footer/>
     <FloatingContact/>
    </BrowserRouter>
  )
}

export default App