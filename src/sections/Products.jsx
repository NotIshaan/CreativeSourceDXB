import AnimatedSection from '../components/AnimatedSection';
import SectionHeading from '../components/SectionHeading';
import { FiArrowRight } from 'react-icons/fi';
import './Products.css';

const products = [
    {
        id: 1,
        title: 'Leather Products',
        desc: 'Handcrafted menu covers, cheque presenters, coasters, room folders, and guest directories for luxury hotels and restaurants.',
        image: '/images/leather-products.png',
    },
    {
        id: 2,
        title: 'Safety & Display',
        desc: 'Gold and chrome stanchions, retractable barriers, easel stands, and A-frame signage for hospitality and events.',
        image: '/images/safety-barriers.png',
    },
    {
        id: 3,
        title: 'Display Stands',
        desc: 'Wooden and aluminum easel stands, podium stands, and signage holders for boutique hotels and upscale restaurants.',
        image: '/images/easel-stands.png',
    },
];

export default function Products() {
    return (
        <section id="products" className="products section section--dark">
            <div className="container">
                <SectionHeading
                    label="Our Products"
                    title="Premium quality for the hospitality industry"
                    dark
                />

                <div className="products__showcase">
                    {products.map((product, i) => (
                        <AnimatedSection key={product.id} direction="up" delay={i * 0.15}>
                            <div className="products__card">
                                <div className="products__card-image">
                                    <img src={product.image} alt={product.title} />
                                </div>
                                <div className="products__card-content">
                                    <h3 className="products__card-title">{product.title}</h3>
                                    <p className="products__card-desc">{product.desc}</p>
                                    <a href="#contact" className="products__card-link" onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}>
                                        Enquire <FiArrowRight />
                                    </a>
                                </div>
                            </div>
                        </AnimatedSection>
                    ))}
                </div>
            </div>
        </section>
    );
}
