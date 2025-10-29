import React from 'react';

function Footer() {
  return (
    <footer className="footer">
      <style jsx>{`
        .footer {
          background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
          color: white;
          padding: 3rem 0 1rem;
          margin-top: 4rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .footer-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
          margin-bottom: 2rem;
        }
        
        .footer-section {
          text-align: center;
        }
        
        .footer-section h3 {
          color: #87CEEB;
          margin-bottom: 1rem;
          font-size: 1.3rem;
          font-weight: bold;
        }
        
        .footer-section p {
          opacity: 0.9;
          line-height: 1.6;
          margin-bottom: 1rem;
        }
        
        .social-links {
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin-top: 1rem;
        }
        
        .social-link {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 50px;
          height: 50px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 50%;
          color: white;
          text-decoration: none;
          font-size: 1.5rem;
          transition: all 0.3s ease;
          border: 2px solid rgba(255, 255, 255, 0.2);
        }
        
        .social-link:hover {
          background: #87CEEB;
          color: #1e3c72;
          transform: translateY(-3px);
          box-shadow: 0 5px 15px rgba(135, 206, 235, 0.3);
          border-color: #87CEEB;
        }
        
        .footer-bottom {
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          padding-top: 1rem;
          text-align: center;
          opacity: 0.8;
          font-size: 0.9rem;
        }
        
        .footer-links {
          display: flex;
          justify-content: center;
          gap: 2rem;
          margin-bottom: 1rem;
          flex-wrap: wrap;
        }
        
        .footer-links a {
          color: #87CEEB;
          text-decoration: none;
          transition: color 0.3s ease;
        }
        
        .footer-links a:hover {
          color: white;
          text-decoration: underline;
        }
        
        @media (max-width: 768px) {
          .footer-content {
            grid-template-columns: 1fr;
            gap: 1.5rem;
            padding: 0 1rem;
          }
          
          .social-links {
            gap: 0.8rem;
          }
          
          .social-link {
            width: 45px;
            height: 45px;
            font-size: 1.3rem;
          }
          
          .footer-links {
            gap: 1rem;
            font-size: 0.9rem;
          }
        }
      `}</style>
      
      <div className="footer-content">
        <div className="footer-section">
          <h3>Our School</h3>
          <p>
            Empowering minds, building futures through excellence in education. 
            We are committed to providing the highest quality education and 
            comprehensive school management solutions.
          </p>
        </div>
        
        <div className="footer-section">
          <h3>Quick Links</h3>
          <div className="footer-links">
            <a href="/">Home</a>
            <a href="/about">About Us</a>
            <a href="/contact">Contact</a>
            <a href="/login">Login</a>
          </div>
        </div>
        
        <div className="footer-section">
          <h3>Follow Us</h3>
          <p>Stay connected with us on social media for updates and news.</p>
          <div className="social-links">
            <a 
              href="https://facebook.com" 
              className="social-link" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Follow us on Facebook"
            >
              📘
            </a>
            <a 
              href="https://instagram.com" 
              className="social-link" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Follow us on Instagram"
            >
              📷
            </a>
            <a 
              href="https://linkedin.com" 
              className="social-link" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Follow us on LinkedIn"
            >
              💼
            </a>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2024 Our School Management System. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
