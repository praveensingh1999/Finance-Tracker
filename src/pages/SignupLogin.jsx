import React from 'react'
import Signup  from '../components/Signup'
import Header from '../components/Header'
import Login from './Login';
function SignupLogin() {
 
  return (
    <div className="container">
      <div><Header/></div>
      <Signup/>

    </div>
    
  )
}

export default SignupLogin