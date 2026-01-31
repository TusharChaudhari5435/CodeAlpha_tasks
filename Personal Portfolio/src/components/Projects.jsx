import React from 'react';
import { motion } from 'framer-motion';

const projects = [
    {
        title: "Chatbot Web Application",
        description: "Developed a React-based chatbot application focusing on component-based architecture, state management, and handling user interactions efficiently."
    },
    {
        title: "E-commerce Style Web Application",
        description: "Built a web application with routing, reusable components, and dynamic UI rendering. Integrated frontend with APIs to handle data flow and application logic."
    },
    {
        title: "Arduino & ESP32 Mini Projects",
        description: "Worked on hardware-based projects involving Arduino Uno and ESP32, focusing on microcontroller programming, automation tasks, sensor interfacing, and basic IoT concepts."
    }
];

const Projects = () => {
    return (
        <section id="projects" style={{ padding: '6rem 0' }}>
            <div className="container">
                <h2 className="section-title">Projects</h2>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            className="card"
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>{project.title}</h3>
                            <p style={{ color: 'var(--text-secondary)' }}>{project.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
