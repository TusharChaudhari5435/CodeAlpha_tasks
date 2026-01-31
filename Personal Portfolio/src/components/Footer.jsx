import React from 'react';
import { FaHeart } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer style={{ padding: '2rem 0', textAlign: 'center', background: 'var(--bg-primary)', borderTop: '1px solid var(--border-color)' }}>
            <div className="container">
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                    © {new Date().getFullYear()} Tushar Chaudhari. Built with <FaHeart style={{ color: 'red' }} /> using React & MERN principles.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
