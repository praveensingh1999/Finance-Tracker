import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { toast } from "react-toastify";
import Signup from "./Signup";

function LoginComponent() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [login, setlogin] = useState(true);

  function handleLogin(e) {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      toast.error("All fields are mandatory");
      return;
    }

    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        toast.success("Login successful!");
        console.log("User logged in:", userCredential.user);
        // clear input fields
        setEmail("");
        setPassword("");
      })
      .catch((error) => {
        toast.error(error.message);
      });
  }

  function signuppage() {
    setlogin(false);
  }

  return (
    <>
      {login ? (
        <div className="login-container">
          <div className="login-box">
            <h1 className="login-heading">Login to Finance</h1>

            <form className="login-form" onSubmit={handleLogin}>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <button type="submit" className="btn-primary">
                Login
              </button>
            </form>

            <p className="footer-text">
              Don’t have an account?{" "}
              <span className="link-text" onClick={signuppage}>
                Sign up here
              </span>
            </p>
          </div>
        </div>
      ) : (
        <Signup />
      )}
    </>
  );
}
export default LoginComponent;