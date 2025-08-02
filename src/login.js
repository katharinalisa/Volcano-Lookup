import React, { useState } from 'react';
import { Link, Redirect } from 'react-router-dom';

const API_URL = 'http://4.237.58.241:3000';

function LoginForm({ onLogin }) {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [errorMessage, setErrorMessage] = useState('');
  const [redirect, setRedirect] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
  
    try {
      const response = await fetch(`${API_URL}/user/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      });
      const data = await response.json();
      console.log(data);
  
      if (response.ok) {
        localStorage.setItem('token', data.token); 
        localStorage.setItem('email', formData.email);
  
        setErrorMessage('');
        onLogin(data); 
        setRedirect(true); 
        window.alert('Login successful!'); 
      } else {
        setErrorMessage(data.message);
      }
    } catch (error) {
      console.error('Error logging in:', error);
      setErrorMessage('An error occurred while logging in. Please try again later.');
    }
  };
  
  
  
  

  if (redirect) {
    return <Redirect to="/" />;
  }

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>
        <button className="custom-button" type="submit">Login</button>
        <div className="form-group">
          <label>No Account yet?</label> 
          <Link to="/signup">Sign Up</Link>
        </div>
      </form>
      {errorMessage && <div style={{ color: 'red', fontSize: '16px' }}>Error: {errorMessage}</div>}
    </div>
  );
}

export default LoginForm;
