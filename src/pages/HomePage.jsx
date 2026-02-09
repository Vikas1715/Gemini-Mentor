import { useState } from 'react';
import Header from '../components/Header';
import ImageCarousel from '../components/ImageCarousel';
import FeatureCard from '../components/FeatureCard';
import AuthModal from '../components/AuthModal';

export default function HomePage() {
  const [authModal, setAuthModal] = useState(null);

  const whyChooseData = [
    { 
      icon: '⚡', 
      title: 'AI-Powered', 
      desc: 'Latest AI technology for personalized learning',
      color: '#FFD700',
      bgColor: '#FFF9E6'
    },
    { 
      icon: '📊', 
      title: 'Real-Time Feedback', 
      desc: 'Instant feedback on your performance',
      color: '#FF6B6B',
      bgColor: '#FFE5E5'
    },
    { 
      icon: '🎯', 
      title: 'Goal-Oriented', 
      desc: 'Structured learning path to success',
      color: '#4ECDC4',
      bgColor: '#E8F8F7'
    },
    { 
      icon: '🏆', 
      title: 'Proven Results', 
      desc: 'Thousands of successful professionals',
      color: '#95D5B2',
      bgColor: '#E8F8F2'
    }
  ];

  return (
    <div>
      <Header onAuthClick={setAuthModal} />
      
      {/* Hero Carousel */}
      <ImageCarousel />

      {/* Features Section */}
      <section id="features" style={{
        padding: 'clamp(40px, 8vw, 80px)',
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{
            textAlign: 'center',
            fontSize: 'clamp(28px, 6vw, 40px)',
            marginBottom: '15px',
            color: '#1a1a1a',
            fontWeight: '700'
          }}>
            What We Offer
          </h2>
          <p style={{
            textAlign: 'center',
            fontSize: 'clamp(14px, 2vw, 18px)',
            color: '#555',
            marginBottom: '50px',
            maxWidth: '600px',
            margin: '0 auto 50px'
          }}>
            Prepare for your dream job with AI-powered tools designed to help you succeed
          </p>

          {/* Feature Cards */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '30px',
            justifyContent: 'center'
          }}>
            <FeatureCard
              icon="🎤"
              title="Practice Interviews"
              description="Practice mock interviews with AI and get instant feedback to improve your performance."
              path="/practice"
            />
            <FeatureCard
              icon="📚"
              title="Build Projects"
              description="Create portfolio projects guided by AI. Learn by building real-world applications."
              path="/study"
            />
            <FeatureCard
              icon="🔍"
              title="Thinking Debugger"
              description="Debug your coding logic with AI assistance. Understand complex problems step by step."
              path="/debugger"
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" style={{
        padding: 'clamp(40px, 8vw, 80px)',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: 'clamp(28px, 6vw, 40px)',
            marginBottom: '15px',
            color: 'white',
            textAlign: 'center',
            fontWeight: '700'
          }}>
            Why Choose Gemini AI?
          </h2>
          <p style={{
            textAlign: 'center',
            fontSize: 'clamp(14px, 2vw, 18px)',
            color: 'rgba(255,255,255,0.9)',
            marginBottom: '60px',
            maxWidth: '600px',
            margin: '0 auto 60px'
          }}>
            Discover what makes us the best platform for your career transformation
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '30px',
            marginTop: '40px'
          }}>
            {whyChooseData.map((item, idx) => (
              <div
                key={idx}
                style={{
                  padding: '40px 30px',
                  backgroundColor: item.bgColor,
                  borderRadius: '15px',
                  border: '2px solid transparent',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  position: 'relative',
                  overflow: 'hidden',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-10px)';
                  e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.2)';
                  e.currentTarget.style.borderColor = item.color;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
                  e.currentTarget.style.borderColor = 'transparent';
                }}
              >
                {/* Icon with background */}
                <div style={{
                  width: '80px',
                  height: '80px',
                  backgroundColor: item.color,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '40px',
                  marginBottom: '20px',
                  boxShadow: `0 4px 15px ${item.color}40`
                }}>
                  {item.icon}
                </div>

                <h3 style={{
                  color: item.color,
                  marginBottom: '10px',
                  fontSize: 'clamp(18px, 3vw, 22px)',
                  fontWeight: '700'
                }}>
                  {item.title}
                </h3>

                <p style={{
                  color: '#555',
                  fontSize: 'clamp(13px, 2vw, 15px)',
                  lineHeight: '1.6',
                  margin: 0
                }}>
                  {item.desc}
                </p>

                {/* Decorative line */}
                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  width: '0%',
                  height: '4px',
                  backgroundColor: item.color,
                  transition: 'width 0.4s ease'
                }}
                ref={(el) => {
                  if (el) {
                    el.parentElement?.addEventListener('mouseenter', () => {
                      el.style.width = '100%';
                    });
                    el.parentElement?.addEventListener('mouseleave', () => {
                      el.style.width = '0%';
                    });
                  }
                }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{
        padding: 'clamp(40px, 8vw, 80px)',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        textAlign: 'center'
      }}>
        <h2 style={{ 
          fontSize: 'clamp(28px, 6vw, 40px)', 
          marginBottom: '20px',
          fontWeight: '700'
        }}>
          Ready to Start Your Journey?
        </h2>
        <p style={{ 
          fontSize: 'clamp(14px, 2vw, 18px)', 
          marginBottom: '30px',
          color: 'rgba(255,255,255,0.9)'
        }}>
          Join thousands of professionals who have already transformed their careers
        </p>
        <button
          onClick={() => setAuthModal('register')}
          style={{
            padding: '15px 40px',
            backgroundColor: 'white',
            color: '#667eea',
            border: 'none',
            borderRadius: '50px',
            fontSize: 'clamp(14px, 2vw, 18px)',
            fontWeight: '700',
            cursor: 'pointer',
            transition: 'all 0.3s',
            boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'scale(1.05)';
            e.target.style.boxShadow = '0 8px 25px rgba(0,0,0,0.3)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'scale(1)';
            e.target.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
          }}
        >
          Get Started Free →
        </button>
      </section>

      {/* Footer */}
      <footer style={{
        padding: '40px',
        backgroundColor: '#1a1a1a',
        color: 'white',
        textAlign: 'center'
      }}>
        <p style={{ margin: 0, fontSize: '14px' }}>© 2025 Gemini AI. All rights reserved.</p>
      </footer>

      {/* Auth Modal */}
      {authModal && (
        <AuthModal
          type={authModal}
          onClose={() => setAuthModal(null)}
        />
      )}
    </div>
  );
}

