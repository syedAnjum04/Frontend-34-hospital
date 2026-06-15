import React from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Home from './Home'
import Contact from './Contact'
import About from './About'
import Navbar from './Navbar'
import Doctorcard from './Doctorcard'
import AddDoctor from './AddDoctor'
import DoctorDetails from './DoctorDetails'
import EditDoctor from './EditDoctor'
import LoginPage from './LoginPage'
import ProtectRoute from './ProtectRoute'

export default function App() {
  let isLogin = true;
  return (
    <div>
      <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/about" element={<About/>} />
        {/* <Route path="/add-doctor" element={
          isLogin ? <AddDoctor/> : <h1>Please login first</h1>
        } /> */}


      <Route path="/add-doctor" element={
        <ProtectRoute>
          <AddDoctor/>
        </ProtectRoute>
        } />
        <Route path="/doctors/:id" element={<DoctorDetails/>} />
        <Route path="/edit/:id" element={<EditDoctor/>} />
        <Route path="/Login" element={<LoginPage/>} />
      </Routes>
      </BrowserRouter>
    </div>
  )
}
