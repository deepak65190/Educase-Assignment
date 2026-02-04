import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    password: '',
    companyName: ''
  });

  const [focused, setFocused] = useState({
    fullName: false,
    phoneNumber: false,
    email: false,
    password: false,
    companyName: false
  });

  const [isAgency, setIsAgency] = useState(true);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFocus = (field) => {
    setFocused(prev => ({ ...prev, [field]: true }));
  };

  const handleBlur = (field) => {
    setFocused(prev => ({ ...prev, [field]: false }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  navigate("/profile")
  };

  const inputContainerStyle = {
    position: 'relative',
    marginBottom: '20px'
  };

  const getLabelStyle = (field, isRequired) => ({
    position: 'absolute',
    left: '16px',
    top: (focused[field] || formData[field]) ? '-10px' : '14px',
    fontSize: (focused[field] || formData[field]) ? '12px' : '15px',
    fontWeight: '500',
    color: (focused[field] || formData[field]) ? '#7c3aed' : '#9ca3af',
    background: 'white',
    padding: '0 4px',
    transition: 'all 0.2s ease',
    pointerEvents: 'none'
  });

  const inputStyle = (field) => ({
    width: '100%',
    padding: '14px 16px',
    fontSize: '15px',
    color: '#1a1a1a',
    background: 'white',
    border: `1px solid ${focused[field] ? '#7c3aed' : '#e5e7eb'}`,
    borderRadius: '8px',
    outline: 'none',
    transition: 'border-color 0.2s ease',
    boxSizing: 'border-box'
  });

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      
      padding: '20px',
       background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
     
    }}>
      <div style={{
        background: 'white',
        borderRadius: '16px',
        padding: window.innerWidth < 480 ? '32px 24px' : '48px 40px',
        maxWidth: '420px',
        width: '100%',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '32px'
        }}>
          <h1 style={{
            fontSize: window.innerWidth < 480 ? '24px' : '28px',
            fontWeight: '600',
            color: '#1a1a1a',
            margin: 0,
            textAlign: 'left',
            lineHeight: '1.2'
          }}>
            Create your<br />PopX account
          </h1>
         
        </div>
        
        <form onSubmit={handleSubmit}>
          <div style={inputContainerStyle}>
            <label style={getLabelStyle('fullName', true)}>
              Full Name
            </label>
            <input
              type="text"
              value={formData.fullName}
              onChange={(e) => handleChange('fullName', e.target.value)}
              onFocus={() => handleFocus('fullName')}
              onBlur={() => handleBlur('fullName')}
              style={inputStyle('fullName')}
              
            />
          </div>

          <div style={inputContainerStyle}>
            <label style={getLabelStyle('phoneNumber', true)}>
              Phone number
            </label>
            <input
              type="tel"
              value={formData.phoneNumber}
              onChange={(e) => handleChange('phoneNumber', e.target.value)}
              onFocus={() => handleFocus('phoneNumber')}
              onBlur={() => handleBlur('phoneNumber')}
              style={inputStyle('phoneNumber')}
              
            />
          </div>

          <div style={inputContainerStyle}>
            <label style={getLabelStyle('email', true)}>
              Email address
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              onFocus={() => handleFocus('email')}
              onBlur={() => handleBlur('email')}
              style={inputStyle('email')}
              required
            />
          </div>

          <div style={inputContainerStyle}>
            <label style={getLabelStyle('password', true)}>
              Password 
            </label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => handleChange('password', e.target.value)}
              onFocus={() => handleFocus('password')}
              onBlur={() => handleBlur('password')}
              style={inputStyle('password')}
              required
            />
          </div>

          <div style={inputContainerStyle}>
            <label style={getLabelStyle('companyName', false)}>
              Company name
            </label>
            <input
              type="text"
              value={formData.companyName}
              onChange={(e) => handleChange('companyName', e.target.value)}
              onFocus={() => handleFocus('companyName')}
              onBlur={() => handleBlur('companyName')}
              style={inputStyle('companyName')}
            />
          </div>

          <div style={{ marginBottom: '32px' }}>
            <p style={{
              fontSize: '15px',
              color: '#1a1a1a',
              margin: '0 0 12px 0',
              fontWeight: '500'
            }}>
              Are you an Agency?
            </p>
            <div style={{ display: 'flex', gap: '24px' }}>
              <label style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer',
                fontSize: '15px',
                color: '#1a1a1a'
              }}>
                <div 
                  onClick={() => setIsAgency(true)}
                  style={{
                    width: '20px',
                    height: '20px',
                    borderRadius: '50%',
                    border: '2px solid #7c3aed',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.2s ease'
                  }}
                >
                  {isAgency && (
                    <div style={{
                      width: '10px',
                      height: '10px',
                      borderRadius: '50%',
                      background: '#7c3aed'
                    }} />
                  )}
                </div>
                Yes
              </label>
              <label style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer',
                fontSize: '15px',
                color: '#1a1a1a'
              }}>
                <div 
                  onClick={() => setIsAgency(false)}
                  style={{
                    width: '20px',
                    height: '20px',
                    borderRadius: '50%',
                    border: '2px solid #d1d5db',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.2s ease'
                  }}
                >
                  {!isAgency && (
                    <div style={{
                      width: '10px',
                      height: '10px',
                      borderRadius: '50%',
                      background: '#d1d5db'
                    }} />
                  )}
                </div>
                No
              </label>
            </div>
          </div>

          <button 
            type="submit"
            style={{
              width: '100%',
              padding: window.innerWidth < 480 ? '14px' : '16px',
              fontSize: window.innerWidth < 480 ? '15px' : '16px',
              fontWeight: '600',
              color: 'white',
              background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              boxShadow: '0 4px 14px rgba(139, 92, 246, 0.4)'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 6px 20px rgba(139, 92, 246, 0.5)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 4px 14px rgba(139, 92, 246, 0.4)';
            }}
           
          >
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
};

export default Signup;