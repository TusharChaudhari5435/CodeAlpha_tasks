import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
    const navLinks = [
        { name: 'Home', href: '#hero' },
        { name: 'About me', href: '#about' },
        { name: 'Services', href: '#skills' }, // Mapping 'Skills' to 'Services' position in ref
        { name: 'Projects', href: '#projects' },
        { name: 'Contact me', href: '#contact' },
    ];

    return (
        <nav style={{ padding: '2rem 0', position: 'absolute', width: '100%', top: 0, zIndex: 10 }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                {/* LOGO */}
                <div style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>
                    <span style={{ color: 'var(--accent)' }}>Tushar</span>
                    <span style={{ color: 'var(--text-primary)' }}>.dev</span>
                </div>

                {/* Links */}
                <ul style={{ display: 'flex', gap: '3rem', listStyle: 'none' }} className="desktop-menu">
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            <a href={link.href} style={{ fontSize: '1rem', fontWeight: '500' }} className="nav-link">
                                {link.name}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Hire Me Button (Nav) */}
                <a href="#contact" className="btn btn-primary" style={{ padding: '0.6rem 1.5rem', fontSize: '0.9rem' }}>
                    Hire Me
                </a>
            </div>
            <style>{`
        .nav-link:hover { color: var(--accent); }
        @media (max-width: 768px) {
          .desktop-menu { display: none !important; }
        }
      `}</style>
        </nav>
    );
};

export default Navbar;
