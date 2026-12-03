import React from 'react';

const About = () => {
  const containerStyle = {
    maxWidth: '900px',
    margin: '0 auto',
    padding: '44px 36px',
    background: '#FFFFFF',
    borderRadius: '16px',
    border: '1px solid #E5E7EB',
    boxShadow: '0 10px 30px rgba(17, 34, 56, 0.08)',
    textAlign: 'center'
  };

  return (
    <div style={containerStyle}>
      <img
        src="/dp.jpg"
        alt="Vivek Saw"
        style={{
          width: '170px',
          height: '170px',
          borderRadius: '50%',
          objectFit: 'cover',
          border: '4px solid #F45A0A',
          marginBottom: '20px',
          boxShadow: '0 6px 22px rgba(244, 90, 10, 0.25)'
        }}
      />
      <h2 style={{ fontSize: '2.3rem', marginBottom: '8px', color: '#112238' }}>About Me</h2>
      <h3 style={{ fontSize: '1.4rem', color: '#F45A0A', marginBottom: '16px' }}>Vivek Saw</h3>

      <p style={{ color: '#64748B', fontSize: '1.1rem', lineHeight: '1.8', maxWidth: '600px', margin: '0 auto 28px auto' }}>
        <strong style={{ color: '#112238' }}>Welcome to OurShop!</strong> A full-stack MERN e-commerce platform built for modern shopping and seamless checkout.
      </p>
    </div>
  );
};

export default About;
