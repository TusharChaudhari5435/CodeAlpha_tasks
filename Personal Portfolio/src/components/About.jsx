import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" style={{ padding: '6rem 0' }}>
            <div className="container">
                <h2 className="section-title">About Me</h2>

                <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
                    <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: '1.8' }}>
                        I am a 3rd-year ENTC engineering student with a strong interest in software development and full-stack web technologies.
                        I have hands-on experience with the MERN stack, including developing frontend applications using React and understanding backend development using Node.js and Express.
                        I enjoy structuring applications, integrating APIs, and solving logical and technical problems.
                        I am focused on strengthening my backend skills and building scalable, practical applications suitable for real-world use.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default About;
