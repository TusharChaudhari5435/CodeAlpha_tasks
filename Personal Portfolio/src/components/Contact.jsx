import React from 'react';
import { motion } from 'framer-motion';
import { FaPaperPlane, FaUser, FaEnvelope } from 'react-icons/fa';

const Contact = () => {
    return (
        <section id="contact" style={{ padding: '8rem 0 10rem 0' }}>
            <div className="container" style={{ maxWidth: '800px' }}>
                <h2 className="section-title">Ready to Collaborate?</h2>

                <div className="glass-card" style={{ padding: '3rem' }}>
                    <form style={{ display: 'grid', gap: '2rem' }} onSubmit={(e) => e.preventDefault()}>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
                            <div style={{ position: 'relative' }}>
                                <FaUser style={{ position: 'absolute', top: '1rem', left: '1rem', color: 'var(--text-secondary)' }} />
                                <input
                                    type="text"
                                    placeholder="Your Name"
                                    style={{
                                        width: '100%', padding: '1rem 1rem 1rem 3rem',
                                        background: 'rgba(0,0,0,0.3)', border: '1px solid var(--glass-border)',
                                        borderRadius: '12px', color: 'white', outline: 'none'
                                    }}
                                />
                            </div>
                            <div style={{ position: 'relative' }}>
                                <FaEnvelope style={{ position: 'absolute', top: '1rem', left: '1rem', color: 'var(--text-secondary)' }} />
                                <input
                                    type="email"
                                    placeholder="Your Email"
                                    style={{
                                        width: '100%', padding: '1rem 1rem 1rem 3rem',
                                        background: 'rgba(0,0,0,0.3)', border: '1px solid var(--glass-border)',
                                        borderRadius: '12px', color: 'white', outline: 'none'
                                    }}
                                />
                            </div>
                        </div>

                        <textarea
                            rows="5"
                            placeholder="Tell me about your project..."
                            style={{
                                width: '100%', padding: '1rem',
                                background: 'rgba(0,0,0,0.3)', border: '1px solid var(--glass-border)',
                                borderRadius: '12px', color: 'white', outline: 'none', resize: 'vertical'
                            }}
                        ></textarea>

                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="btn-primary"
                            style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontSize: '1.2rem' }}
                        >
                            Send Message <FaPaperPlane />
                        </motion.button>
                    </form>

                    <div style={{ marginTop: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                        <p>Or email me directly at <a href="mailto:chaudharit887@gmail.com" style={{ color: 'var(--accent)' }}>chaudharit887@gmail.com</a></p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
