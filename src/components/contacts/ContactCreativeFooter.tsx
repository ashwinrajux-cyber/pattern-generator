
import React from 'react';
import Link from 'next/link';

const ContactCreativeFooter = () => {
    return (
        <footer className="contact-creative-footer-area pb-50" style={{ backgroundColor: '#000' }}>
            <div className="container container-1230">
                <div className="row mb-60">
                    <div className="col-12">
                        <div className="d-flex align-items-center">
                            <h3 className="text-white fs-30 mr-20" style={{ whiteSpace: 'nowrap' }}>WE ARE HERE!</h3>
                            <div className="w-100" style={{ height: '1px', backgroundColor: 'rgba(255,255,255,0.2)' }}></div>
                        </div>
                    </div>
                </div>

                <div className="row">
                    <div className="col-lg-4 col-md-4 mb-40">
                        <h4 className="text-white fs-18 mb-20">Visit Our Office</h4>
                        <p className="text-white opacity-75">
                            1st Floor Indavaraam, 9A-3, Kousaly Infopark, <br />
                            Thrissur, Koratty, Kerala-680308
                        </p>
                    </div>
                    <div className="col-lg-4 col-md-4 mb-40">
                        <h4 className="text-white fs-18 mb-20">Contact Us</h4>
                        <ul className="list-unstyled text-white opacity-75">
                            <li><a href="mailto:info@aproitsolutions.com" className="text-white text-decoration-none">info@aproitsolutions.com</a></li>
                            <li><a href="mailto:hr@aproitsolutions.com" className="text-white text-decoration-none">hr@aproitsolutions.com</a></li>
                            <li><a href="mailto:sales@aproitsolutions.com" className="text-white text-decoration-none">sales@aproitsolutions.com</a></li>
                            <li className="mt-2"><a href="tel:+918281883058" className="text-white text-decoration-none">+91 8281 883 058</a></li>
                            <li><a href="tel:+919746344954" className="text-white text-decoration-none">+91 9746 344 954</a></li>
                        </ul>
                    </div>
                    <div className="col-lg-4 col-md-4 mb-40">
                        <h4 className="text-white fs-18 mb-20">Follow Us</h4>
                        <ul className="list-unstyled text-white opacity-75">
                            <li><Link href="#" className="text-white text-decoration-none">Instagram</Link></li>
                            <li><Link href="#" className="text-white text-decoration-none">LinkedIn</Link></li>
                            <li><Link href="#" className="text-white text-decoration-none">Behance</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="row mt-40">
                    <div className="col-12">
                        <div style={{ height: '1px', backgroundColor: 'rgba(255,255,255,0.1)' }}></div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default ContactCreativeFooter;
