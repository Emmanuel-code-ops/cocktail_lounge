import React from 'react'
import Navbar from './component/Navbar'
import Hero from './component/Hero'
import Cocktails from './Cocktails'       
import About from './About'
const App = () => {
  return (
    <main>
      <Navbar/>
      <Hero/>
      <Cocktails/>
      <About/>
    </main>
  )
}

export default App
