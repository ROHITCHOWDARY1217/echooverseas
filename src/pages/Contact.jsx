import { useEffect, useState } from 'react';
import './Contact.css';
import contactImg from '../assets/contact.jpg';

const Contact = () => {
  const [status, setStatus] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  useEffect(() => {
    if (status !== 'success') return undefined;

    const timeout = setTimeout(() => setStatus(''), 4000);
    return () => clearTimeout(timeout);
  }, [status]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setErrorMessage('');

    const form = e.currentTarget;
    const submission = new FormData(form);
    submission.append('access_key', '2a858b23-1831-4f88-ab1e-c5cf6bf32ea3');
    submission.set('inquiry_subject', submission.get('subject'));
    submission.set('subject', 'New Eccho Overseas Counselling Inquiry');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          Accept: 'application/json'
        },
        body: submission
      });
      const data = await response.json();

      if (response.ok && data.success) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        form.reset();
      } else {
        console.error('Web3Forms Error:', data);
        setErrorMessage(data.message || 'The form could not be submitted. Please try again.');
        setStatus('error');
      }
    } catch (error) {
      console.error('Web3Forms submission failed:', error);
      setErrorMessage('Could not connect to the form service. Check your connection and try again.');
      setStatus('error');
    }
  };

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <div className="contact-hero">
        <div className="container">
          <h1>Contact Us</h1>
          <p>The World is Emerging with Novelty Come and Experience with US</p>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="breadcrumb">
        <div className="container">
          <span>Home</span>
          <span className="separator">›</span>
          <span className="active">Contact Us</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="section-padding container">
        <div className="contact-content">
          {/* Form Section */}
          <div className="contact-form-section">
            <h2>Get in <span>Touch</span></h2>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  placeholder="Name*"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Email*"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject*"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <textarea
                  name="message"
                  placeholder="Message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
                {status === 'sending' ? 'SENDING...' : 'SUBMIT NOW'}
              </button>
              {status === 'success' && (
                <p className="contact-form-status success contact-form-toast" role="status">
                  Thank you! Our team will reach out to you soon.
                </p>
              )}
              {status === 'error' && (
                <p className="contact-form-status error" role="alert">
                  {errorMessage}
                </p>
              )}
            </form>
          </div>

          {/* Image Section */}
          <div className="contact-image-section">
            <img src={contactImg} alt="Contact" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
