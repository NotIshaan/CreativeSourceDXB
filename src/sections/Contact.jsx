import { useState } from 'react';
import { FiSend } from 'react-icons/fi';
import AnimatedSection from '../components/AnimatedSection';
import SectionHeading from '../components/SectionHeading';
import './Contact.css';

export default function Contact() {
    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
    };

    return (
        <section id="contact" className="contact section">
            <div className="container">
                <div className="contact__grid">
                    <div className="contact__info">
                        <SectionHeading
                            label="Contact"
                            title="Let's work together"
                            description="Have a project in mind? We'd love to hear about it. Send us a message and we'll get back to you within 24 hours."
                        />

                        <AnimatedSection direction="up" delay={0.2}>
                            <div className="contact__details">
                                <div className="contact__detail">
                                    <span className="contact__detail-label">Email</span>
                                    <a href="mailto:sales@creativesourcesdxb.com" className="contact__detail-value">sales@creativesourcesdxb.com</a>
                                </div>
                                <div className="contact__detail">
                                    <span className="contact__detail-label">Phone</span>
                                    <span className="contact__detail-value">+971 4 3920888</span>
                                </div>
                                <div className="contact__detail">
                                    <span className="contact__detail-label">Address</span>
                                    <span className="contact__detail-value">PO Box: 41406, Dubai, UAE</span>
                                </div>
                            </div>
                        </AnimatedSection>
                    </div>

                    <AnimatedSection direction="right" delay={0.2} className="contact__form-col">
                        <form className="contact__form" onSubmit={handleSubmit}>
                            <div className="contact__form-row">
                                <div className="contact__field">
                                    <label htmlFor="name" className="contact__label">Name</label>
                                    <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required className="contact__input" />
                                </div>
                                <div className="contact__field">
                                    <label htmlFor="email" className="contact__label">Email</label>
                                    <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className="contact__input" />
                                </div>
                            </div>
                            <div className="contact__field">
                                <label htmlFor="subject" className="contact__label">Subject</label>
                                <input type="text" id="subject" name="subject" value={formData.subject} onChange={handleChange} required className="contact__input" />
                            </div>
                            <div className="contact__field">
                                <label htmlFor="message" className="contact__label">Message</label>
                                <textarea id="message" name="message" value={formData.message} onChange={handleChange} required className="contact__input contact__textarea" rows={5} />
                            </div>
                            <button type="submit" className={`btn ${submitted ? 'btn--accent' : 'btn--primary'}`} style={{ width: '100%', justifyContent: 'center' }}>
                                {submitted ? 'Message Sent!' : <><FiSend /> Send Message</>}
                            </button>
                        </form>
                    </AnimatedSection>
                </div>
            </div>
        </section>
    );
}
