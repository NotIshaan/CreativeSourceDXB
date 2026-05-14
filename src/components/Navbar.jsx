import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';
import './Navbar.css';

const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Products', href: '#products' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const handleClick = (e, href) => {
        e.preventDefault();
        setMobileOpen(false);
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
            <div className="nav__inner container--wide">
                <a href="#" className="nav__logo" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                    Creative Sources<span className="nav__logo-dot">.</span>
                </a>

                <div className="nav__links">
                    {navLinks.map(link => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="nav__link"
                            onClick={(e) => handleClick(e, link.href)}
                        >
                            {link.label}
                        </a>
                    ))}
                </div>

                <a href="#contact" className="nav__cta btn btn--primary" onClick={(e) => handleClick(e, '#contact')}>
                    Let's Talk
                </a>

                <button className="nav__hamburger" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
                    {mobileOpen ? <FaTimes /> : <FaBars />}
                </button>
            </div>

            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        className="nav__mobile"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                    >
                        {navLinks.map(link => (
                            <a
                                key={link.href}
                                href={link.href}
                                className="nav__mobile-link"
                                onClick={(e) => handleClick(e, link.href)}
                            >
                                {link.label}
                            </a>
                        ))}
                        <a href="#contact" className="btn btn--primary" onClick={(e) => handleClick(e, '#contact')} style={{ marginTop: '1rem' }}>
                            Let's Talk
                        </a>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
