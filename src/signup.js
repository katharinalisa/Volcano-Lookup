import React, { useState } from 'react';
import { Link, Redirect } from 'react-router-dom';

const API_URL = 'http://4.237.58.241:3000';

function SignUpForm({ onSignUpSuccess }) {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [errorMessage, setErrorMessage] = useState('');
  const [redirect, setRedirect] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setErrorMessage('Passwords do not match');
      return;
    }
  
    try {
      const response = await fetch(`${API_URL}/user/register`, {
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
        setErrorMessage('');
        localStorage.setItem('token', data.token);
        localStorage.setItem('email', formData.email); 
        onSignUpSuccess(data);
        setRedirect(true);
        window.alert('User successfully created! Please log in.');
      } else {
        setErrorMessage(data.message);
      }
    } catch (error) {
      console.error('Error registering user:', error);
      setErrorMessage('An error occurred while registering. Please try again later.');
    }
  };

  if (redirect) {
    return <Redirect to="/login" />;
  }

  return (
    <div>
      <h2>Sign Up</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="username">Username:</label>
          <input
            type="text"
            id="username"
            name="username"
            value={formData.username}
            onChange={handleChange}
            required
          />
        </div>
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
        <div className="form-group">
          <label htmlFor="confirmPassword">Confirm Password:</label>
          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />
        </div>
        <button className="custom-button" type="submit">Sign Up</button>
        <div className="form-group">
          <label>Already have an account?</label> 
          <Link to="/login">Log in</Link>
        </div>
      </form>
      {errorMessage && <div style={{ color: 'red', fontSize: '16px' }}>Error: {errorMessage}</div>}
    </div>
  );
}  

export default SignUpForm;
