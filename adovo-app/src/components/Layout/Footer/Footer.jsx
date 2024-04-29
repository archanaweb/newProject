import React from "react";
import { FooterWrapper } from './FooterStyle';

const Footer = () => {
    return (
        <FooterWrapper>
            <div className="container">
                <div className="row">
                    <div className="col-md-12 text-center">
                        <p>&copy; {new Date().getFullYear()} Traklead. All Rights Reserved.</p>
                    </div>
                </div>
            </div>
        </FooterWrapper>
    );
}

export default Footer;