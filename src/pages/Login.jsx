import React, { useState } from 'react';
import styles from './css/Login.module.css';
import { useNavigate } from 'react-router-dom';
const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>
          Signin to your<br />PopX account
        </h1>
        
        <p className={styles.description}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>
        
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.inputContainer}>
            <label 
              className={`${styles.floatingLabel} ${
                (emailFocused || email) ? styles.floatingLabelActive : ''
              }`}
            >
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setEmailFocused(true)}
              onBlur={() => setEmailFocused(false)}
              className={`${styles.input} ${emailFocused ? styles.inputFocused : ''}`}
              required
            />
          </div>

          <div className={styles.inputContainer}>
            <label 
              className={`${styles.floatingLabel} ${
                (passwordFocused || password) ? styles.floatingLabelActive : ''
              }`}
            >
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onFocus={() => setPasswordFocused(true)}
              onBlur={() => setPasswordFocused(false)}
              className={`${styles.input} ${passwordFocused ? styles.inputFocused : ''}`}
              required
            />
          </div>

          <button 
            type="submit"
     onClick={() => navigate("/profile")}
            className={styles.submitButton}
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;