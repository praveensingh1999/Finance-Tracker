
import './App.css'
import Header from './components/Header'
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Dashboard from './pages/Dashboard';
import SignupLogin from './pages/SignupLogin';
import React from 'react';

  import { ToastContainer, toast } from 'react-toastify';
function App() {
 

  return (
    <>
    <ToastContainer/>
    <Router>
      <Routes>
        <Route path="/" element={<SignupLogin/>}/>
        
        
       
        <Route path="/dashboard" element={<Dashboard/>}/>
        </Routes>
      
    </Router>
  </>
  )
}

export default App
