import AnimatedSection from '../components/AnimatedSection';
import SectionHeading from '../components/SectionHeading';
import './About.css';

const stats = [
    { number: '8+', label: 'Years Experience' },
    { number: '200+', label: 'Clients Served' },
    { number: '500+', label: 'Projects Delivered' },
];

export default function About() {
    return (
        <section id="about" className="about section">
            <div className="container">
                <SectionHeading
                    label="About Us"
                    title="Your creative and strategic partners"
                    description="At Creative Sources General Trading LLC, we take care of your creative and strategic needs so you can focus on running your business at its full potential."
                />

                <div className="about__grid">
                    <AnimatedSection direction="left" className="about__image-col">
                        <div className="about__image-wrapper">
                            <img src="/images/leather-products.png" alt="Premium leather menu covers" className="about__image" />
                        </div>
                    </AnimatedSection>

                    <div className="about__content-col">
                        <AnimatedSection direction="right" delay={0.1}>
                            <p className="about__text">
                                "Creative Sources" is a multi-disciplinary agency and production company in UAE offering unique and distinctive marketing and branding solutions. Since 2017, our experienced team offers a full-service approach that works to create brand potential and personalized user experience.
                            </p>
                        </AnimatedSection>

                        <AnimatedSection direction="right" delay={0.2}>
                            <blockquote className="about__quote">
                                Our special combination of competitive pricing, premium quality and committed service has immensely contributed to our client's market visibility and customer responsiveness.
                            </blockquote>
                        </AnimatedSection>

                        <AnimatedSection direction="right" delay={0.3}>
                            <div className="about__stats">
                                {stats.map(stat => (
                                    <div key={stat.label} className="about__stat">
                                        <span className="about__stat-number">{stat.number}</span>
                                        <span className="about__stat-label">{stat.label}</span>
                                    </div>
                                ))}
                            </div>
                        </AnimatedSection>
                    </div>
                </div>
            </div>
        </section>
    );
}
