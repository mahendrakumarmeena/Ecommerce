import React, { useState, useEffect } from 'react';
import image1 from '../../assest/banner/img1.webp';
import image2 from '../../assest/banner/img2.webp';
import image3 from '../../assest/banner/img3.jpg';
import image4 from '../../assest/banner/img4.jpg';
import image5 from '../../assest/banner/img5.webp';

import image1Mobile from '../../assest/banner/img1_mobile.jpg';
import image2Mobile from '../../assest/banner/img2_mobile.webp';
import image3Mobile from '../../assest/banner/img3_mobile.jpg';
import image4Mobile from '../../assest/banner/img4_mobile.jpg';
import image5Mobile from '../../assest/banner/img5_mobile.png';

import { FaAngleLeft, FaAngleRight } from 'react-icons/fa6';

const BannerProducts = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  const mobileImages = [
    image1Mobile,
    image2Mobile,
    image3Mobile,
    image4Mobile,
    image5Mobile,
  ];

  const desktopImages = [
    image1,
    image2,
    image3,
    image4,
    image5,
  ];

  const images = isMobile ? mobileImages : desktopImages;

  const nextImage = () => {
    setCurrentImage((prev) =>
      prev < images.length - 1 ? prev + 1 : 0
    );
  };

  const prevImage = () => {
    setCurrentImage((prev) =>
      prev > 0 ? prev - 1 : images.length - 1
    );
  };

  // Update on resize
//   useEffect(() => {
//     const handleResize = () => {
//       setIsMobile(window.innerWidth <= 768);
//     };
//     window.addEventListener('resize', handleResize);
//     return () => window.removeEventListener('resize', handleResize);
//   }, []);

  // Autoplay effect
  useEffect(() => {
    const interval = setInterval(() => {
      nextImage();
    }, 5000); // 5 seconds
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className='container mx-auto px-4 rounded'>
      <div className='h-60 md:h-72 w-full bg-slate-200 relative overflow-hidden'>
        {/* Arrows - Only for Desktop */}
        {!isMobile && (
          <div className='absolute z-10 h-full w-full flex items-center justify-between px-2'>
            <button
              onClick={prevImage}
              className='bg-white shadow-md rounded-full p-2'
            >
              <FaAngleLeft />
            </button>
            <button
              onClick={nextImage}
              className='bg-white shadow-md rounded-full p-2'
            >
              <FaAngleRight />
            </button>
          </div>
        )}

        {/* Image Slider */}
        <div
          className='flex h-full w-full transition-transform duration-500'
          style={{ transform: `translateX(-${currentImage * 100}%)` }}
        >
          {images.map((image, index) => (
            <div className='w-full h-full min-w-full' key={index}>
              <img
                src={image}
                alt={`Banner ${index + 1}`}
                className='w-full h-full object-cover'
              />
            </div>
          ))}
        </div>

        {
            isMobile && (
                <div
                   className='flex h-full w-full overflow-hidden md:hidden'
                >
                {
                    images.map((image, index) => {
                        return(
                            <div className='w-full h-full min-w-full' key={index} style={{ transform: `translateX(-${currentImage * 100}%)` }}>
                                <img
                                    src={image}
                                    alt={`Banner ${index + 1}`}
                                    className='w-full h-full object-cover'
                                />
                            </div>
                        )})
                    }
                </div>
            )
        }
      </div>
    </div>
  );
};

export default BannerProducts;
