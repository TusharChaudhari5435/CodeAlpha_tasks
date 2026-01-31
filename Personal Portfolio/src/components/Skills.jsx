import React from 'react';
import { motion } from 'framer-motion';

const skillsData = [
    {
        category: "Frontend Development",
        skills: ["HTML", "CSS", "JavaScript", "React (components, state, props, hooks, routing)"]
    },
    {
        category: "Backend Development",
        skills: ["Node.js", "Express.js", "RESTful API design"]
    },
    {
        category: "Database",
        skills: ["MongoDB", "MySQL"]
    },
    {
        category: "Tools & Technologies",
        skills: ["Git", "GitHub", "Postman", "Vite", "VS Code", "NPM"]
    },
    {
        category: "Core Strengths",
        skills: ["Problem Solving", "Application Logic", "Structured Learning", "Debugging and Analysis"]
    }
];

const Skills = () => {
    return (
        <section id="skills" style={{ padding: '6rem 0' }}>
            <div className="container">
                <h2 className="section-title">Technical Skills</h2>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
                    {skillsData.map((group, index) => (
                        <motion.div
                            key={index}
                            className="card"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <h3 style={{ fontSize: '1.25rem', color: 'var(--accent)', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                                {group.category}
                            </h3>
                            <ul style={{ listStyle: 'none' }}>
                                {group.skills.map((skill, i) => (
                                    <li key={i} style={{ marginBottom: '0.5rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center' }}>
                                        <span style={{ width: '8px', height: '8px', background: 'var(--accent)', borderRadius: '50%', marginRight: '10px' }}></span>
                                        {skill}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
