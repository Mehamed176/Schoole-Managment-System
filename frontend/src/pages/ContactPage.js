import React, { useState } from 'react';
import Footer from '../components/Footer';

function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="contact-page">
      <style jsx>{`
        .contact-page {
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
        
        .contact-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          margin-bottom: 3rem;
        }
        
        .contact-info {
          background: rgba(0, 0, 0, 0.2);
          padding: 3rem;
          border-radius: 15px;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .contact-form {
          background: rgba(0, 0, 0, 0.2);
          padding: 3rem;
          border-radius: 15px;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .section-title {
          font-size: 2rem;
          font-weight: bold;
          margin-bottom: 1.5rem;
          color: #87CEEB;
        }
        
        .contact-item {
          display: flex;
          align-items: center;
          margin-bottom: 2rem;
          padding: 1rem;
          background: rgba(0, 0, 0, 0.3);
          border-radius: 8px;
          border-left: 4px solid #87CEEB;
        }
        
        .contact-icon {
          font-size: 2rem;
          margin-right: 1rem;
          color: #87CEEB;
        }
        
        .contact-details h4 {
          margin: 0 0 0.5rem 0;
          color: #87CEEB;
          font-weight: bold;
        }
        
        .contact-details p {
          margin: 0;
          opacity: 0.9;
        }
        
        .form-group {
          margin-bottom: 1.5rem;
        }
        
        .form-label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: bold;
          color: #87CEEB;
        }
        
        .form-input, .form-textarea {
          width: 100%;
          padding: 0.75rem;
          border: 1px solid rgba(255, 255, 255, 0.3);
          border-radius: 5px;
          background: rgba(0, 0, 0, 0.3);
          color: white;
          font-size: 1rem;
          transition: border-color 0.3s ease;
        }
        
        .form-input:focus, .form-textarea:focus {
          outline: none;
          border-color: #87CEEB;
          box-shadow: 0 0 5px rgba(135, 206, 235, 0.3);
        }
        
        .form-input::placeholder, .form-textarea::placeholder {
          color: rgba(255, 255, 255, 0.6);
        }
        
        .form-textarea {
          min-height: 120px;
          resize: vertical;
        }
        
        .submit-btn {
          background: linear-gradient(135deg, #87CEEB 0%, #4682B4 100%);
          color: #1e3c72;
          border: none;
          padding: 1rem 2rem;
          font-size: 1.1rem;
          font-weight: bold;
          border-radius: 5px;
          cursor: pointer;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          width: 100%;
        }
        
        .submit-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(135, 206, 235, 0.3);
        }
        
        .map-section {
          background: rgba(0, 0, 0, 0.2);
          padding: 3rem;
          border-radius: 15px;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          margin-top: 2rem;
        }
        
        .map-placeholder {
          width: 100%;
          height: 300px;
          background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.2rem;
          opacity: 0.8;
          border: 2px dashed rgba(255, 255, 255, 0.3);
        }
        
        .hours-section {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
          margin-top: 2rem;
        }
        
        .hours-card {
          background: rgba(0, 0, 0, 0.3);
          padding: 1.5rem;
          border-radius: 8px;
          text-align: center;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .hours-title {
          font-weight: bold;
          color: #87CEEB;
          margin-bottom: 0.5rem;
        }
        
        .hours-time {
          opacity: 0.9;
        }
        
        @media (max-width: 768px) {
          .contact-content {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          
          .page-title {
            font-size: 2rem;
          }
          
          .page-subtitle {
            font-size: 1.1rem;
          }
          
          .container {
            padding: 1rem;
          }
          
          .contact-info, .contact-form {
            padding: 2rem 1.5rem;
          }
        }
      `}</style>
      
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Contact Us</h1>
          <p className="page-subtitle">
            Get in touch with us. We're here to help and answer any questions you might have.
          </p>
        </div>
        
        <div className="contact-content">
          <div className="contact-info">
            <h2 className="section-title">Get In Touch</h2>
            
            <div className="contact-item">
              <div className="contact-icon">📍</div>
              <div className="contact-details">
                <h4>Address</h4>
                <p>123 Education Street<br />Learning District, LD 12345<br />United States</p>
              </div>
            </div>
            
            <div className="contact-item">
              <div className="contact-icon">📞</div>
              <div className="contact-details">
                <h4>Phone</h4>
                <p>+1 (555) 123-4567<br />+1 (555) 987-6543</p>
              </div>
            </div>
            
            <div className="contact-item">
              <div className="contact-icon">✉️</div>
              <div className="contact-details">
                <h4>Email</h4>
                <p>info@ourschool.edu<br />support@ourschool.edu</p>
              </div>
            </div>
            
            <div className="contact-item">
              <div className="contact-icon">🌐</div>
              <div className="contact-details">
                <h4>Website</h4>
                <p>www.ourschool.edu<br />portal.ourschool.edu</p>
              </div>
            </div>
            
            <div className="hours-section">
              <div className="hours-card">
                <div className="hours-title">Monday - Friday</div>
                <div className="hours-time">8:00 AM - 5:00 PM</div>
              </div>
              
              <div className="hours-card">
                <div className="hours-title">Saturday</div>
                <div className="hours-time">9:00 AM - 2:00 PM</div>
              </div>
              
              <div className="hours-card">
                <div className="hours-title">Sunday</div>
                <div className="hours-time">Closed</div>
              </div>
            </div>
          </div>
          
          <div className="contact-form">
            <h2 className="section-title">Send us a Message</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="form-input"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label className="form-label" htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="form-input"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label className="form-label" htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  className="form-input"
                  placeholder="What's this about?"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label className="form-label" htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  className="form-textarea"
                  placeholder="Tell us more about your inquiry..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <button type="submit" className="submit-btn">
                Send Message
              </button>
            </form>
          </div>
        </div>
        
        <div className="map-section">
          <h2 className="section-title">Find Us</h2>
          <div className="map-placeholder">
            📍 Interactive Map - 123 Education Street, Learning District
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default ContactPage;
