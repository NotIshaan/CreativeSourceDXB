import { FaFacebookF, FaLinkedinIn, FaInstagram, FaArrowUp } from 'react-icons/fa';
import './Footer.css';

const footerLinks = [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Products', href: '#products' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
];

export default function Footer() {
    const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer__top">
                    <div className="footer__brand">
                        <h3 className="footer__logo">
                            Creative Sources<span className="footer__logo-dot">.</span>
                        </h3>
                        <p className="footer__tagline">
                            A multi-disciplinary agency and production company in UAE offering unique marketing and branding solutions since 2017.
                        </p>
                    </div>

                    <div className="footer__col">
                        <h4 className="footer__col-title">Links</h4>
                        {footerLinks.map(link => (
                            <a key={link.href} href={link.href} className="footer__link">{link.label}</a>
                        ))}
                    </div>

                    <div className="footer__col">
                        <h4 className="footer__col-title">Contact</h4>
                        <p className="footer__text">PO Box: 41406, Dubai, UAE</p>
                        <a href="mailto:sales@creativesourcesdxb.com" className="footer__link">sales@creativesourcesdxb.com</a>
                        <p className="footer__text">+971 4 3920888</p>
                        <p className="footer__text">+971 502242306</p>
                    </div>

                    <div className="footer__col">
                        <h4 className="footer__col-title">Social</h4>
                        <div className="footer__socials">
                            <a href="#" className="footer__social" aria-label="Facebook"><FaFacebookF /></a>
                            <a href="#" className="footer__social" aria-label="LinkedIn"><FaLinkedinIn /></a>
                            <a href="#" className="footer__social" aria-label="Instagram"><FaInstagram /></a>
                        </div>
                    </div>
                </div>

                <div className="footer__bottom">
                    <p className="footer__copy">© {new Date().getFullYear()} Creative Sources General Trading LLC. All rights reserved.</p>
                    <button className="footer__back-top" onClick={scrollTop} aria-label="Back to top">
                        <FaArrowUp />
                    </button>
                </div>
            </div>
        </footer>
    );
}
