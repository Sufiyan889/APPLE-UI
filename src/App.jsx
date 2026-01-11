import 'bootstrap/dist/css/bootstrap.min.css';
import React from 'react'
import { Route } from 'react-router-dom'
import { Routes } from 'react-router-dom'
import Navbar1 from './Components/Navbar1.jsx'
import Home from './Components/Home.jsx'
import Store from './Components/Store.jsx'
import Mac from './Components/Mac.jsx'
import Ipad from './Components/Ipad.jsx'
import Iphone from './Components/Iphone.jsx'
import Watch from './Components/Watch.jsx'
import Vision from './Components/Vision.jsx'
import AirPods from './Components/AirPods.jsx'
import TVHome from './Components/TVHome.jsx'
import Entertainment from './Components/Entertainment.jsx'
import Accessories from './Components/Accessories.jsx'
import Support from './Components/Support.jsx'
import Landingpage  from './Components/Landingpage.jsx';
import Login from './Components/Login.jsx'
import Signup from './Components/Signup.jsx'
const App = () => {
  return (
    <>
    <Routes>
      <Route path='/nav' Component={Navbar1} />
      <Route path='/login' Component={Login} />
      <Route path='/signup' Component={Signup} />
      <Route path='/home' Component={Home} />
      <Route path='/Store' Component={Store} />
      <Route path='/Mac' Component={Mac} />
      <Route path='/Ipad' Component={Ipad} />
      <Route path='/Iphone' Component={Iphone} />
      <Route path='/Watch' Component={Watch} />
      <Route path='/Vision' Component={Vision} />
      <Route path='/AirPods' Component={AirPods} />
      <Route path='/TV&Home' Component={TVHome} />
      <Route path='/Entertainment' Component={Entertainment} />
      <Route path='/Accessories' Component={Accessories} />
      <Route path='/Support' Component={Support} />
    </Routes>
    <br />
    <Navbar1/>
    <br />
     <Landingpage/>
    </>
  )
}

export default App
