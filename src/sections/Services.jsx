import AnimatedSection from '../components/AnimatedSection';
import SectionHeading from '../components/SectionHeading';
import './Services.css';

const services = [
    {
        num: '01',
        title: 'Branding & Design',
        desc: 'Distinctive brand identities and visual design systems that capture your unique essence and resonate with your target audience.',
    },
    {
        num: '02',
        title: 'Marketing Strategy',
        desc: 'Data-driven marketing campaigns and strategies tailored to maximize your market visibility and customer engagement.',
    },
    {
        num: '03',
        title: 'Print & Production',
        desc: 'Premium quality printing and production services, from business cards to large-format displays and promotional materials.',
    },
    {
        num: '04',
        title: 'Hospitality Products',
        desc: 'Handcrafted leather menu covers, cheque presenters, coasters, and guest directories for hotels and restaurants.',
    },
    {
        num: '05',
        title: 'Event & Display',
        desc: 'Easel stands, safety barriers, banner flags, and custom signage solutions for exhibitions and corporate events.',
    },
    {
        num: '06',
        title: 'Corporate Gifting',
        desc: 'Curated gift sets, leather organizers, tech accessories, and eco-friendly promotional items with custom branding.',
    },
];

export default function Services() {
    return (
        <section id="services" className="services section">
            <div className="container">
                <SectionHeading
                    label="What We Do"
                    title="Services built around your brand"
                    description="Each client is unique — we create tailored strategies that produce unparalleled results."
                />

                <div className="services__list">
                    {services.map((service, i) => (
                        <AnimatedSection key={service.num} direction="up" delay={i * 0.08}>
                            <div className="services__item">
                                <span className="services__num">{service.num}</span>
                                <div className="services__info">
                                    <h3 className="services__title">{service.title}</h3>
                                    <p className="services__desc">{service.desc}</p>
                                </div>
                            </div>
                        </AnimatedSection>
                    ))}
                </div>
            </div>
        </section>
    );
}
