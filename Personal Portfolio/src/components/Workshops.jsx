import React from 'react';
import { motion } from 'framer-motion';

const Workshops = () => {
    return (
        <section id="workshops" style={{ padding: '6rem 0' }}>
            <div className="container">
                <h2 className="section-title">Workshops & Exposure</h2>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                    <motion.div className="card" whileHover={{ y: -5 }}>
                        <h3 style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>Arduino Uno Workshop</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>
                            Gained hands-on exposure to embedded systems, automation, microcontroller programming, and real-time system behavior.
                        </p>
                    </motion.div>

                    <motion.div className="card" whileHover={{ y: -5 }}>
                        <h3 style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>ESP32 Workshop</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>
                            Focused on microcontroller programming, automation tasks, sensor interfacing, and basic IoT concepts.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Workshops;
