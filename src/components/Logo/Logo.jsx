import React from 'react';
import './Logo.css';
import logoImg from '../../Assets/logo.png';

const Logo = () => {
    return (
        <div className="logo">
            <img src={logoImg} alt="The Suits House" />
        </div>
    );
};

export default Logo;
