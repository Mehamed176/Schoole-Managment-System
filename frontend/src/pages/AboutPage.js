import React from 'react';
import Footer from '../components/Footer';

function AboutPage() {
  return (
    <div className="about-page">
      <style jsx>{`
        .about-page {
          background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
          min-height: 100vh;
          color: white;
          padding: 0;
          margin: -20px -15px;
        }
        
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 2rem;
        }
        
        .page-header {
          text-align: center;
          padding: 4rem 0 2rem;
          background: rgba(0, 0, 0, 0.3);
          border-radius: 15px;
          margin-bottom: 3rem;
        }
        
        .page-title {
          font-size: 3rem;
          font-weight: bold;
          margin-bottom: 1rem;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
        }
        
        .page-subtitle {
          font-size: 1.3rem;
          opacity: 0.9;
          max-width: 600px;
          margin: 0 auto;
        }
        
        .content-section {
          background: rgba(0, 0, 0, 0.2);
          padding: 3rem;
          border-radius: 15px;
          margin-bottom: 2rem;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .section-title {
          font-size: 2rem;
          font-weight: bold;
          margin-bottom: 1.5rem;
          color: #87CEEB;
        }
        
        .section-content {
          font-size: 1.1rem;
          line-height: 1.8;
          opacity: 0.9;
        }
        
        .mission-vision-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          margin: 2rem 0;
        }
        
        .mission-card, .vision-card {
          background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
          padding: 2rem;
          border-radius: 10px;
          text-align: center;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .card-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
        }
        
        .card-title {
          font-size: 1.5rem;
          font-weight: bold;
          margin-bottom: 1rem;
          color: #87CEEB;
        }
        
        .card-content {
          line-height: 1.6;
          opacity: 0.9;
        }
        
        .values-list {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
          margin: 2rem 0;
        }
        
        .value-item {
          background: rgba(0, 0, 0, 0.3);
          padding: 1.5rem;
          border-radius: 8px;
          text-align: center;
          border-left: 4px solid #87CEEB;
        }
        
        .value-title {
          font-weight: bold;
          margin-bottom: 0.5rem;
          color: #87CEEB;
        }
        
        .value-description {
          font-size: 0.9rem;
          opacity: 0.8;
        }
        
        .team-section {
          background: rgba(0, 0, 0, 0.2);
          padding: 3rem;
          border-radius: 15px;
          margin-top: 2rem;
        }
        
        .team-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
          margin-top: 2rem;
        }
        
        .team-member {
          background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
          padding: 2rem;
          border-radius: 10px;
          text-align: center;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .member-avatar {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: #87CEEB;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
          margin: 0 auto 1rem;
          color: #1e3c72;
          font-weight: bold;
        }
        
        .member-name {
          font-weight: bold;
          margin-bottom: 0.5rem;
          color: #87CEEB;
        }
        
        .member-role {
          font-size: 0.9rem;
          opacity: 0.8;
          margin-bottom: 1rem;
        }
        
        .member-description {
          font-size: 0.9rem;
          line-height: 1.5;
          opacity: 0.9;
        }
        
        @media (max-width: 768px) {
          .page-title {
            font-size: 2rem;
          }
          
          .page-subtitle {
            font-size: 1.1rem;
          }
          
          .container {
            padding: 1rem;
          }
          
          .content-section {
            padding: 2rem 1.5rem;
          }
        }
      `}</style>
      
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">About Our School</h1>
          <p className="page-subtitle">
            Dedicated to providing exceptional education and fostering academic excellence for over two decades
          </p>
        </div>
        
        <div className="content-section">
          <h2 className="section-title">Our Story</h2>
          <p className="section-content">
            Founded in 2000, our school has been at the forefront of educational innovation, combining traditional values 
            with modern teaching methodologies. We believe in nurturing each student's unique potential while preparing 
            them for the challenges of tomorrow's world. Our comprehensive school management system reflects our commitment 
            to excellence in every aspect of education.
          </p>
          
          <p className="section-content">
            Over the years, we have grown from a small institution to a leading educational establishment, serving 
            thousands of students across various programs. Our digital transformation journey began with the development 
            of this integrated management system, designed to streamline operations and enhance the learning experience 
            for all stakeholders.
          </p>
        </div>
        
        <div className="mission-vision-grid">
          <div className="mission-card">
            <div className="card-icon">🎯</div>
            <h3 className="card-title">Our Mission</h3>
            <p className="card-content">
              To provide a nurturing and innovative learning environment that empowers students to achieve their 
              full potential, develop critical thinking skills, and become responsible global citizens through 
              comprehensive education and character development.
            </p>
          </div>
          
          <div className="vision-card">
            <div className="card-icon">🌟</div>
            <h3 className="card-title">Our Vision</h3>
            <p className="card-content">
              To be recognized as a premier educational institution that shapes future leaders through excellence 
              in academics, character building, and innovative technology integration, preparing students to 
              thrive in an ever-changing world.
            </p>
          </div>
        </div>
        
        <div className="content-section">
          <h2 className="section-title">Our Core Values</h2>
          <div className="values-list">
            <div className="value-item">
              <h4 className="value-title">Excellence</h4>
              <p className="value-description">Committed to the highest standards in education and service</p>
            </div>
            
            <div className="value-item">
              <h4 className="value-title">Integrity</h4>
              <p className="value-description">Upholding honesty and ethical behavior in all endeavors</p>
            </div>
            
            <div className="value-item">
              <h4 className="value-title">Innovation</h4>
              <p className="value-description">Embracing new technologies and teaching methods</p>
            </div>
            
            <div className="value-item">
              <h4 className="value-title">Respect</h4>
              <p className="value-description">Valuing diversity and treating everyone with dignity</p>
            </div>
            
            <div className="value-item">
              <h4 className="value-title">Collaboration</h4>
              <p className="value-description">Working together for shared success and growth</p>
            </div>
            
            <div className="value-item">
              <h4 className="value-title">Responsibility</h4>
              <p className="value-description">Taking ownership of our actions and their impact</p>
            </div>
          </div>
        </div>
        
        <div className="team-section">
          <h2 className="section-title">Leadership Team</h2>
          <p className="section-content">
            Our dedicated leadership team brings together decades of experience in education, technology, 
            and administration to ensure the highest quality of service and innovation.
          </p>
          
          <div className="team-grid">
            <div className="team-member">
              <div className="member-avatar">JD</div>
              <h4 className="member-name">Dr. Jane Doe</h4>
              <p className="member-role">Principal & CEO</p>
              <p className="member-description">
                With over 20 years in education leadership, Dr. Doe leads our institution with vision and dedication.
              </p>
            </div>
            
            <div className="team-member">
              <div className="member-avatar">JS</div>
              <h4 className="member-name">John Smith</h4>
              <p className="member-role">Academic Director</p>
              <p className="member-description">
                Expert in curriculum development and educational technology integration.
              </p>
            </div>
            
            <div className="team-member">
              <div className="member-avatar">MJ</div>
              <h4 className="member-name">Maria Johnson</h4>
              <p className="member-role">IT Director</p>
              <p className="member-description">
                Oversees our digital infrastructure and ensures seamless technology operations.
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default AboutPage;
