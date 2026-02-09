import { useState, useEffect } from 'react';
import fist from '../assets/fist.jpg';
import jobInterview from '../assets/job interviw.jpg';
import reviewResume from '../assets/reviewResume.webp';
import second from '../assets/second.jpg';

const images = [
  {
    src: fist,
    title: 'Master Interview Skills',
    description: 'Practice with AI-powered mock interviews and get real-time feedback on your performance.'
  },
  {
    src: jobInterview,
    title: 'Land Your Dream Job',
    description: 'Prepare for job interviews with personalized coaching and strategies to stand out.'
  },
  {
    src: reviewResume,
    title: 'Resume Review & Feedback',
    description: 'Get AI feedback on your resume and optimize it for ATS and recruiters.'
  },
  {
    src: second,
    title: 'Build Real Projects',
    description: 'Learn by building practical projects that boost your portfolio and skills.'
  }
];

export default function ImageCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [autoPlay]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    setAutoPlay(false);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
    setAutoPlay(false);
  };

  return (
    <div style={{
      width: '100%',
      height: '600px',
      position: 'relative',
      overflow: 'hidden',
      backgroundColor: '#f0f0f0'
    }}>
      {/* Images */}
      {images.map((image, index) => (
        <div
          key={index}
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            opacity: index === currentIndex ? 1 : 0,
            transition: 'opacity 1s ease-in-out',
            display: 'flex',
            alignItems: 'center'
          }}
        >
          <img
            src={image.src}
            alt={image.title}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover'
            }}
          />
          {/* Overlay with gradient */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'linear-gradient(135deg, rgba(0,123,255,0.4) 0%, rgba(0,0,0,0.5) 100%)'
          }} />
        </div>
      ))}

      {/* Content */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        color: 'white',
        textAlign: 'center',
        zIndex: 10,
        width: '90%',
        maxWidth: '700px'
      }}>
        <h1 style={{
          fontSize: 'clamp(32px, 5vw, 56px)',
          fontWeight: 'bold',
          margin: '0 0 20px 0',
          animation: 'fadeInUp 0.8s ease',
          textShadow: '2px 2px 8px rgba(0,0,0,0.3)'
        }}>
          {images[currentIndex].title}
        </h1>
        <p style={{
          fontSize: 'clamp(14px, 2vw, 20px)',
          margin: 0,
          animation: 'fadeInUp 0.8s ease 0.2s both',
          textShadow: '1px 1px 4px rgba(0,0,0,0.3)'
        }}>
          {images[currentIndex].description}
        </p>
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={goToPrevious}
        style={{
          position: 'absolute',
          left: '20px',
          top: '50%',
          transform: 'translateY(-50%)',
          backgroundColor: 'rgba(255,255,255,0.5)',
          border: 'none',
          color: 'white',
          fontSize: '30px',
          padding: '10px 15px',
          cursor: 'pointer',
          borderRadius: '5px',
          zIndex: 20,
          transition: 'all 0.3s'
        }}
        onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(255,255,255,0.8)'}
        onMouseLeave={(e) => e.target.style.backgroundColor = 'rgba(255,255,255,0.5)'}
      >
        ❮
      </button>
      <button
        onClick={goToNext}
        style={{
          position: 'absolute',
          right: '20px',
          top: '50%',
          transform: 'translateY(-50%)',
          backgroundColor: 'rgba(255,255,255,0.5)',
          border: 'none',
          color: 'white',
          fontSize: '30px',
          padding: '10px 15px',
          cursor: 'pointer',
          borderRadius: '5px',
          zIndex: 20,
          transition: 'all 0.3s'
        }}
        onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(255,255,255,0.8)'}
        onMouseLeave={(e) => e.target.style.backgroundColor = 'rgba(255,255,255,0.5)'}
      >
        ❯
      </button>

      {/* Dots */}
      <div style={{
        position: 'absolute',
        bottom: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        gap: '10px',
        zIndex: 20
      }}>
        {images.map((_, index) => (
          <div
            key={index}
            onClick={() => {
              setCurrentIndex(index);
              setAutoPlay(false);
            }}
            style={{
              width: index === currentIndex ? '30px' : '10px',
              height: '10px',
              backgroundColor: index === currentIndex ? '#007bff' : 'rgba(255,255,255,0.5)',
              borderRadius: '5px',
              cursor: 'pointer',
              transition: 'all 0.3s'
            }}
          />
        ))}
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @media (max-width: 768px) {
          div {
            height: 400px !important;
          }
        }
      `}</style>
    </div>
  );
}
