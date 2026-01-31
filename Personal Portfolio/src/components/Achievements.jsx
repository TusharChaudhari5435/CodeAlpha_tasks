import React from 'react';

const Achievements = () => {
    return (
        <section id="achievements" style={{ padding: '6rem 0', background: 'var(--bg-secondary)' }}>
            <div className="container">
                <h2 className="section-title">Achievements</h2>
                <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
                    <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>
                        Completed MERN stack fundamentals with hands-on projects. Successfully applied frontend and backend concepts in practical applications. Participated in Arduino Uno and ESP32 workshops and continuously improved problem-solving abilities through consistent technical practice.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Achievements;
