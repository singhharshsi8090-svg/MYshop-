import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/HomePage'
import Navbar from './component/Navbar'
import Men from './pages/MenPage'
import Ladies from './pages/LadiesPage'
import Kids from './pages/Kids'
import Kitchen from './pages/Kitchen'
import Beauty from './pages/Beauty'
import Jewellery from './pages/Jewellery'
import Electronics from './pages/Electronics'
import Sports from './pages/Sports'
import Car from './pages/Car'

import Cart from './pages/Cart'
import Login from './pages/Login'

const App = () => {
  return (
    <>
      <Navbar />
     
      {/* All the Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/men" element={<Men />} />
        <Route path="/ladies" element={<Ladies />} />
        <Route path="/kids" element={<Kids />} />
        <Route path="/ kitchen" element={<Kitchen />} />
        <Route path="/beauty" element={<Beauty />} />
        <Route path="/jewellery" element={<Jewellery />} />
        <Route path="/electronics" element={< Electronics />} />
        <Route path="/sports" element={<Sports />} />
        <Route path="/car" element={< Car />} />
       <Route path='/login' element={<Login/>}/>

      </Routes>
      <Routes>
        <Route path="/cart" element={<Cart />} />
      </Routes>





    </>
  )
}

export default App



