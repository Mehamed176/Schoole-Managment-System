import React from 'react';
import Footer from '../components/Footer';

function HomePage() {
  return (
    <div className="homepage">
      <style jsx>{`
        .homepage {
          background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
          min-height: calc(100vh - 76px);
          color: white;
          padding: 0;
          margin: 0;
          width: 100%;
          margin-top: 0;
        }
        
        .hero-section {
          background: linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.6)), 
                      linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
          min-height: calc(100vh - 76px);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }
        
        .school-image {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          z-index: -2;
        }
        
        .hero-content {
          text-align: center;
          z-index: 1;
          padding: 2rem;
          background: rgba(0, 0, 0, 0.3);
          border-radius: 15px;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .hero-title {
          font-size: 3.5rem;
          font-weight: bold;
          margin-bottom: 1rem;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
        }
        
        .hero-subtitle {
          font-size: 1.5rem;
          margin-bottom: 2rem;
          opacity: 0.9;
        }
        
        .features-section {
          background: #000;
          padding: 4rem 0;
        }
        
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
        }
        
        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          margin-top: 3rem;
        }
        
        .feature-card {
          background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
          padding: 2rem;
          border-radius: 10px;
          text-align: center;
          transition: transform 0.3s ease;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .feature-card:hover {
          transform: translateY(-5px);
        }
        
        .feature-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
        }
        
        .feature-title {
          font-size: 1.5rem;
          font-weight: bold;
          margin-bottom: 1rem;
        }
        
        .feature-description {
          opacity: 0.9;
          line-height: 1.6;
        }
        
        .section-title {
          text-align: center;
          font-size: 2.5rem;
          font-weight: bold;
          margin-bottom: 1rem;
        }
        
        .section-subtitle {
          text-align: center;
          font-size: 1.2rem;
          opacity: 0.8;
          margin-bottom: 2rem;
        }
        
        @media (max-width: 768px) {
          .hero-title {
            font-size: 2.5rem;
          }
          
          .hero-subtitle {
            font-size: 1.2rem;
          }
          
          .hero-content {
            margin: 1rem;
            padding: 1.5rem;
          }
        }
      `}</style>
      
      <div className="hero-section">
        <img 
          src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
          alt="Modern School Building" 
          className="school-image"
        />
        <div className="hero-content">
          <h1 className="hero-title">Welcome to Our School</h1>
          <p className="hero-subtitle">Empowering minds, building futures through excellence in education</p>
        </div>
      </div>
      
      <div className="features-section">
        <div className="container">
          <h2 className="section-title">Why Choose Our School?</h2>
          <p className="section-subtitle">Comprehensive education management for the digital age</p>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">📚</div>
              <h3 className="feature-title">Student Management</h3>
              <p className="feature-description">
                Complete student information system with academic records, attendance tracking, and performance analytics.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3 className="feature-title">Tuition Management</h3>
              <p className="feature-description">
                Streamlined tuition payment processing with automated billing and payment tracking for students and parents.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3 className="feature-title">Attendance Tracking</h3>
              <p className="feature-description">
                Real-time attendance monitoring with detailed reports and automated notifications for parents and staff.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">👥</div>
              <h3 className="feature-title">Multi-Role Access</h3>
              <p className="feature-description">
                Secure role-based access for administrators, teachers, and students with appropriate permissions.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3 className="feature-title">Secure Platform</h3>
              <p className="feature-description">
                Enterprise-grade security with data encryption and secure authentication to protect student information.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3 className="feature-title">Modern Interface</h3>
              <p className="feature-description">
                Intuitive and responsive design that works seamlessly across desktop, tablet, and mobile devices.
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default HomePage;
