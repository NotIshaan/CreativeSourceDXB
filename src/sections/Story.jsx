import AnimatedSection from '../components/AnimatedSection';
import SectionHeading from '../components/SectionHeading';
import './Story.css';

export default function Story() {
    return (
        <section id="story" className="story section section--alt">
            <div className="container">
                <div className="story__grid">
                    <div className="story__text-col">
                        <SectionHeading
                            label="Our Story"
                            title="Innovative & creative solutions since 2017"
                        />

                        <AnimatedSection direction="up" delay={0.1}>
                            <p className="story__text">
                                Since 2017, Creative Sources General Trading LLC has helped companies strategize and implement their creative visions. Our growing Market Advertising is driven by passionate thinkers who work closely with each brand to create strategies that produce unparalleled results.
                            </p>
                        </AnimatedSection>

                        <AnimatedSection direction="up" delay={0.2}>
                            <p className="story__text">
                                We love content and design, but thrive on the data necessary to succeed in a digital world. Our highly professional standards and focus on premium client service has earned us goodwill and esteem among our clients.
                            </p>
                        </AnimatedSection>

                        <AnimatedSection direction="up" delay={0.3}>
                            <div className="story__highlights">
                                <div className="story__highlight">
                                    <span className="story__highlight-year">2017</span>
                                    <span className="story__highlight-text">Founded in Dubai, UAE</span>
                                </div>
                                <div className="story__highlight">
                                    <span className="story__highlight-year">2020</span>
                                    <span className="story__highlight-text">Launched leather products line</span>
                                </div>
                                <div className="story__highlight">
                                    <span className="story__highlight-year">2024</span>
                                    <span className="story__highlight-text">Serving 200+ clients</span>
                                </div>
                            </div>
                        </AnimatedSection>
                    </div>

                    <AnimatedSection direction="right" delay={0.2} className="story__image-col">
                        <div className="story__image-wrapper">
                            <img src="/images/safety-barriers.png" alt="Premium stanchions in hotel lobby" className="story__image" />
                        </div>
                    </AnimatedSection>
                </div>
            </div>
        </section>
    );
}
