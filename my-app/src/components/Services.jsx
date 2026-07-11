import React from 'react';
import { FaShippingFast, FaShieldAlt, FaHeadset, FaUndo, FaCreditCard, FaBoxOpen } from 'react-icons/fa';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: <FaShippingFast />,
      title: 'Fast Delivery',
      description: 'Get your products delivered within 2-3 business days across Pakistan.',
      color: '#00d4ff'
    },
    {
      icon: <FaShieldAlt />,
      title: 'Secure Shopping',
      description: 'Your transactions are 100% secure with our encrypted payment system.',
      color: '#ff6b6b'
    },
    {
      icon: <FaHeadset />,
      title: '24/7 Customer Support',
      description: 'Our dedicated team is always available to help you with any queries.',
      color: '#ffd93d'
    },
    {
      icon: <FaUndo />,
      title: 'Easy Returns',
      description: 'Not satisfied? Return within 30 days for a full refund.',
      color: '#6bcb77'
    },
    {
      icon: <FaCreditCard />,
      title: 'Multiple Payments',
      description: 'Pay via credit card, bank transfer, or cash on delivery.',
      color: '#a66cff'
    },
    {
      icon: <FaBoxOpen />,
      title: 'Quality Products',
      description: 'All products are carefully selected for premium quality and durability.',
      color: '#ff8a5c'
    }
  ];

  return (
    <section className="services-section">
      <div className="services-container">
        <div className="services-header">
          <h2>Our <span>Services</span></h2>
          <p className="services-subtitle">
            We offer a wide range of services to make your shopping experience exceptional
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon" style={{ color: service.color }}>
                {service.icon}
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>

        <div className="services-cta">
          <h3>Need Help?</h3>
          <p>Contact our support team for any assistance</p>
          <a href="/contact" className="cta-btn">Get in Touch</a>
        </div>
      </div>
    </section>
  );
};

export default Services;