import React from 'react';
import heroImage1 from '../images/heroSectionImage1.svg';
import arrowIcon from '../images/arrowButton.svg';

export default function HeroSection() {
    return (
        <div className='flex items-center justify-center gap-8'>
            <button>
                <img className='rotate-180' src={arrowIcon.src} alt="Left Arrow" />
            </button>
            <img className='max-w-4xl' src={heroImage1.src} alt="Hero Image" />
            <button>
                <img src={arrowIcon.src} alt="Right Arrow" />
            </button>
        </div>
    )
}
