import React from 'react';
import logo from '../../assets/logo.png'
import { Link } from 'react-router';

const EcoVoiceLogo = () => {
    return (
        <div>
            <Link to="/" className="flex items-center group select-none">
              <img
                src={logo}
                className="w-20 h-20 object-cover rounded-full group-hover:rotate-12 transition-transform duration-500"
                alt="EcoVoice Logo"
              />
              <span className="text-4xl font-extrabold relative -left-4 text-transparent bg-clip-text bg-gradient-to-r from-green-600 via-green-500 to-teal-600 drop-shadow-md animate-gradient-x">
                EcoVoice
              </span>
            </Link> 
        </div>
    );
};

export default EcoVoiceLogo;