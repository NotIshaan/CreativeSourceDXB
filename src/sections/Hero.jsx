import { motion } from 'framer-motion';
import { FiArrowDownRight } from 'react-icons/fi';
import AnimatedSection from '../components/AnimatedSection';
import './Hero.css';

const words = ['Where', 'Creativity', 'Meets', 'Strategy'];

export default function Hero() {
    return (
        <section id="home" className="hero">
            <div className="container">
                <div className="hero__content">
                    <AnimatedSection direction="fade" delay={0}>
                        <span className="label label--accent">Creative Sources — Dubai, UAE</span>
                    </AnimatedSection>

                    <h1 className="hero__title">
                        {words.map((word, i) => (
                            <motion.span
                                key={word}
                                className={`hero__word ${word === 'Creativity' ? 'hero__word--accent' : ''}`}
                                initial={{ opacity: 0, y: 40 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 + i * 0.1, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
                            >
                                {word}{' '}
                            </motion.span>
                        ))}
                    </h1>

                    <AnimatedSection direction="up" delay={0.8}>
                        <p className="hero__subtitle">
                            A multi-disciplinary agency and production company offering unique marketing, branding solutions, and premium leather products.
                        </p>
                    </AnimatedSection>

                    <AnimatedSection direction="up" delay={1}>
                        <div className="hero__actions">
                            <a href="#services" className="btn btn--primary" onClick={(e) => { e.preventDefault(); document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' }); }}>
                                Explore Our Work <FiArrowDownRight />
                            </a>
                            <a href="#contact" className="btn btn--outline" onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}>
                                Get In Touch
                            </a>
                        </div>
                    </AnimatedSection>
                </div>

                <AnimatedSection direction="up" delay={1.2} className="hero__image-wrapper">
                    <img src="/images/leather-products.png" alt="Premium leather products" className="hero__image" />
                </AnimatedSection>
            </div>
        </section>
    );
}
