import React, { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { toast } from "react-toastify";
import { auth } from "../firebase";
import Login from "../pages/Login";

function Signup() {
  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [confirmpassword, setconfirmpassword] = useState("");
  const [loading, setloading] = useState(false);
  const [login, setlogin] = useState(false);

  // ✅ Toggle between Signup and Login
  function loginwithemail() {
    setlogin(true);
    
  }

  function signupwithemail(e) {
    e.preventDefault();
    setloading(true);

    if (!name.trim() || !email.trim() || !password.trim() || !confirmpassword.trim()) {
      toast.error("All fields are mandatory");
      setloading(false);
      return;
    }

    if (password !== confirmpassword) {
      toast.error("Passwords do not match");
      setloading(false);
      return;
    }

    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        toast.success("User created successfully");
        console.log("user", userCredential.user);

        // ✅ Reset form fields
        setname("");
        setemail("");
        setpassword("");
        setconfirmpassword("");
      })
      .catch((error) => {
        toast.error(error.message);
      })
      .finally(() => setloading(false));
  }

  // ✅ Conditional rendering for login/signup
  if (login) {
    return <Login />;
  }

  return (
    <div className="signup-container">
      <div className="signup-box">
        <h1 className="signup-heading">
          Sign Up on <span>Finance</span>
        </h1>

        <form className="signup-form" onSubmit={signupwithemail}>
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setname(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setemail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setpassword(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Confirm Password</label>
            <input
              type="password"
              placeholder="Confirm your password"
              value={confirmpassword}
              onChange={(e) => setconfirmpassword(e.target.value)}
            />
          </div>

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? "Loading..." : "Sign Up with Email"}
          </button>
        </form>

        <div className="divider">
          <div className="line"></div>
          <p>or</p>
          <div className="line"></div>
        </div>

        <button className="btn-google" disabled={loading}>
          {loading ? "Loading..." : "Sign Up with Google"}
        </button>

        <p className="footer-text">
          Already have an account?{" "}
          <span className="link-text" onClick={loginwithemail}>
            Click here
          </span>
        </p>
      </div>
    </div>
  );
}

export default Signup;
