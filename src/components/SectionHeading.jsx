import AnimatedSection from './AnimatedSection';
import './SectionHeading.css';

export default function SectionHeading({ label, title, description, align = 'left', dark = false }) {
    return (
        <div className={`section-heading section-heading--${align} ${dark ? 'section-heading--dark' : ''}`}>
            {label && (
                <AnimatedSection direction="fade" delay={0}>
                    <span className="section-heading__label">{label}</span>
                </AnimatedSection>
            )}
            <AnimatedSection direction="up" delay={0.1}>
                <h2 className="section-heading__title">{title}</h2>
            </AnimatedSection>
            {description && (
                <AnimatedSection direction="up" delay={0.2}>
                    <p className="section-heading__desc">{description}</p>
                </AnimatedSection>
            )}
        </div>
    );
}
