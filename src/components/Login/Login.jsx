import React, { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";


const Login = () => {

 const navigate = useNavigate();
  const ondash=()=>{  
    navigate('/dash');
  } 
  const [email, setEmail] =useState("");
const handleEmailChange = (event) => {
  setEmail(event.target.value);
};
const [password, setPassword] =useState("");
const handlepassword = (event) => {
  setPassword(event.target.value);
};
const handlesubmit = async (event) => {
  event.preventDefault();   
 const form ={
    Email: email,
    Password: password,
 }
  console.log(form);
  try {
      const response = await fetch('http://localhost:3000/auth/login', {
        method: 'POST',
           headers:{
            "content-type":"application/json"
           },
           body:JSON.stringify(form)
      })
    }
    catch (error) {
      console.log(error);
      
    }
}
  return (

    <>
   
    <div className="full-bg">
      <div className="bg-overlay" />

      <header className="top-nav">
        <div className="brand-logo">
          <span className="brand-mark">MU</span>
          <span className="brand-text">MALIKS</span>
        </div>
        <span className="brand-tagline">Bus &amp; Train tickets in a few taps.</span>
      </header>
        
      <main className="center-layout">
        <div className="accent-ring ring-left" />
        <div className="accent-ring ring-right" />

        <section className="auth-panel glass">
          <div className="auth-header">
            <p className="eyebrow">Welcome back traveler</p>
            <h1>Sign in to continue your journey</h1>
            <p>
              Book buses and trains, track live departures, and manage your trips.
            </p>
          </div>

          <form className="auth-form" autoComplete="on" onSubmit={handlesubmit}>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="you@example.com"
                required
                value={email}
                onChange={handleEmailChange}
              />
            </div>

            <div className="field">
              <div className="field-label-row">
                <label htmlFor="password">Password</label>
                <button type="button" className="link-button small">
                  Forgot?
                </button>
              </div>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="Enter your password"
                required
                value={password}
                onChange={handlepassword}
              />
            </div>

            <div className="field field-checkbox">
              <label className="checkbox">
                <input type="checkbox" id="remember" name="remember" />
                <span className="checkbox-control" />
                <span>Keep me signed in on this device</span>
              </label>
            </div>

            <button type="submit" className="primary-btn" onClick={ondash}>
              Sign in
            </button>

            <p className="form-footer-text">
              New to TravelGo?{" "}
              <a href="#" className="link">
                Create an account
              </a>
            </p>
          </form>

          <div className="mini-stats">
            <div className="stat">
              <span className="stat-label">Today</span>
              <span className="stat-value">524</span>
              <span className="stat-sub">Tickets booked</span>
            </div>
            <div className="stat">
              <span className="stat-label">On time</span>
              <span className="stat-value">94%</span>
              <span className="stat-sub">Live tracking</span>
            </div>
            <div className="stat">
              <span className="stat-label">Coverage</span>
              <span className="stat-value">120+</span>
              <span className="stat-sub">Cities</span>
            </div>
          </div>
        </section>
      </main>
    </div>
    
    </>
  );
};

export default Login;
