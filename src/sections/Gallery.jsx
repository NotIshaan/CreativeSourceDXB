import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { FaTimes } from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading';
import './Gallery.css';

const galleryImages = [
    { id: 1, src: '/images/leather-products.png', alt: 'Premium leather menu covers and accessories' },
    { id: 2, src: '/images/safety-barriers.png', alt: 'Gold and chrome stanchion barriers' },
    { id: 3, src: '/images/easel-stands.png', alt: 'Wooden and aluminum display stands' },
    { id: 4, src: '/images/leather-products.png', alt: 'Leather coasters and bill folders' },
    { id: 5, src: '/images/safety-barriers.png', alt: 'Hotel lobby crowd control' },
    { id: 6, src: '/images/easel-stands.png', alt: 'Event signage solutions' },
];

export default function Gallery() {
    const [lightbox, setLightbox] = useState(null);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.1 });

    return (
        <section id="gallery" className="gallery section section--alt">
            <div className="container">
                <SectionHeading
                    label="Gallery"
                    title="A glimpse into our work"
                    align="center"
                />

                <div className="gallery__grid" ref={ref}>
                    {galleryImages.map((img, i) => (
                        <motion.div
                            key={img.id}
                            className="gallery__item"
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: i * 0.08, duration: 0.5 }}
                            onClick={() => setLightbox(img)}
                        >
                            <img src={img.src} alt={img.alt} className="gallery__image" />
                        </motion.div>
                    ))}
                </div>
            </div>

            <AnimatePresence>
                {lightbox && (
                    <motion.div
                        className="gallery__lightbox"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setLightbox(null)}
                    >
                        <motion.div
                            className="gallery__lightbox-inner"
                            initial={{ scale: 0.9 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.9 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button className="gallery__lightbox-close" onClick={() => setLightbox(null)}>
                                <FaTimes />
                            </button>
                            <img src={lightbox.src} alt={lightbox.alt} />
                            <p className="gallery__lightbox-caption">{lightbox.alt}</p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
