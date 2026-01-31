import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaInstagram } from 'react-icons/fa';

const Hero = () => {
    return (
        <section id="hero" style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            paddingTop: '80px', // Spacing for navbar
            position: 'relative'
        }}>
            <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', alignItems: 'center', gap: '2rem' }}>

                {/* Left Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="subtitle">Hi I am</span>
                    <h2 style={{ fontSize: '1.5rem', color: 'var(--text-secondary)', marginBottom: '0.5rem', fontWeight: '500' }}>Tushar Chaudhari</h2>
                    <h1 style={{ fontSize: '3.5rem', fontWeight: '800', lineHeight: '1.2', marginBottom: '1.5rem' }}>
                        MERN Stack <br />
                        <span style={{ color: 'var(--accent)' }}>Developer</span>
                    </h1>

                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '500px', marginBottom: '2.5rem' }}>
                        MERN stack developer with hands-on experience in frontend development and backend concepts. Skilled in building interactive web applications, working with REST APIs, and applying logical problem-solving to real-world development tasks.
                    </p>

                    <div style={{ marginBottom: '3rem' }}>
                        <a href="#contact" className="btn btn-primary">Hire Me</a>
                        <a href="/resume.pdf" download className="btn btn-outline" style={{ display: 'none' }}>Download CV</a> {/* Hiding Download CV as implied not provided, showing Hire Me */}
                    </div>

                    {/* Social Icons matching reference style */}
                    <div style={{ display: 'flex', gap: '1.5rem', fontSize: '1.5rem' }}>
                        <a href="https://www.linkedin.com/in/tushar-chaudhari-12b208290" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
                        <a href="https://github.com/TusharChaudhari5435" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
                        <a href="mailto:chaudharit887@gmail.com"><FaEnvelope /></a>
                    </div>
                </motion.div>

                {/* Right Image - The User Complaint was size. We make it BIG. */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}
                >
                    {/* Circular/Custom Shape Background behind image */}
                    <div style={{
                        position: 'absolute',
                        width: '450px',
                        height: '450px',
                        background: 'var(--bg-secondary)',
                        borderRadius: '50%',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        zIndex: -1,
                        border: '2px solid var(--border-color)'
                    }}></div>

                    <img
                        src="/profile.jpg"
                        alt="Tushar Chaudhari"
                        style={{
                            width: '400px', // significantly larger
                            height: 'auto',
                            borderRadius: '20px', // Slightly rounded corners, or could be circle depending on exact ref preference, going with rounded rect which is modern
                            filter: 'grayscale(0%)', // Keep color
                            boxShadow: '0 20px 40px rgba(0,0,0,0.5)'
                        }}
                    />
                </motion.div>
            </div>

            <style>{`
        @media (max-width: 900px) {
          #hero .container { grid-template-columns: 1fr; text-align: center; }
          #hero img { width: 300px; margin-top: 2rem; }
          .subtitle { margin: 0 auto; }
          #hero div { align-items: center; }
          #hero div:last-child { justify-content: center; }
        }
      `}</style>
        </section>
    );
};

export default Hero;
