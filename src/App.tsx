import React, { useState } from 'react';
import { X, Twitter, Instagram, Linkedin, Facebook, Youtube, Github } from 'lucide-react';

// 1. Import the desired image. Adjust the path as needed, based on your file structure.
// Assuming images folder is a sibling of components folder, and App.tsx is inside src.
import backgroundImage from './images/Gemini_Generated_Image_ivsu0fivsu0fivsu.png'; // Corrected path
export default function App() {
  const [email, setEmail] = useState('');
  const [isNotified, setIsNotified] = useState(false);

  const handleNotify = () => {
    // Basic email validation check for demonstration
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailRegex.test(email)) {
      // In a real application, you would send the email to your server here.
      setIsNotified(true);
      setEmail(''); // Clear input on success
      setTimeout(() => setIsNotified(false), 3000);
    } else {
      // Simple visual feedback for invalid email
      alert('Please enter a valid email address.');
    }
  };

  return (
    // 2. Apply the background image using the style prop and Tailwind classes for size/position.
    <div 
      className="relative min-h-screen overflow-hidden antialiased"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        // Optional: Add an overlay for better text readability, replacing the bg-gradient class.
        // The background color from the original code has been removed here.
      }}
    >
      
      {/* Close button */}
      <button 
        className="absolute top-6 right-6 text-gray-300 hover:text-gray-400 transition-colors z-20"
        aria-label="Close"
      >
        <X className="w-5 h-5" />
      </button>

      {/* Large atmospheric arch with orange glow (Pure CSS to ensure compilation) */}
      {/* Retaining the glow/arch effects, but you might want to remove these as they might conflict with a detailed background image */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1400px] h-[800px] pointer-events-none">
        
        {/* Orange glow source at top center */}
        <div 
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full"
          style={{
            // Mimics the blurred orange glow effect
            background: 'radial-gradient(circle at center, rgba(255, 126, 0, 0.15) 100%, transparent 60%)',
            filter: 'blur(80px)',
          }}
        />
        
        {/* Large arch shape (subtle frosted glass effect) */}
        <div 
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[900px]"
          style={{
            background: 'radial-gradient(ellipse 50% 45% at 50% 0%, rgba(255, 220, 200, 0.08) 0%, rgba(240, 240, 245, 0.05) 30%, transparent 60%)',
            filter: 'blur(40px)',
            borderRadius: '50% 50% 50% 50% / 45% 45% 55% 55%',
          }}
        />
        
        {/* Subtle outline of arch */}
        <div 
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[950px] h-[850px]"
          style={{
            border: '1px solid rgba(255, 230, 220, 0.15)',
            borderRadius: '50% 50% 50% 50% / 45% 45% 55% 55%',
            filter: 'blur(2px)',
          }}
        />
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-8 pt-32 pb-20">
        <div className="max-w-2xl w-full text-center space-y-8">
          {/* Headline */}
          <h1 
            className="text-[#2a2a2a] tracking-tight"
            style={{ 
              fontFamily: "'Inter', sans-serif", // Using Inter as requested default
              fontSize: '3.5rem',
              fontWeight: 700,
              letterSpacing: '-0.02em'
            }}
          >
            Coming soon!
          </h1>

          {/* Subtitle */}
          <p 
            className="text-[#6b6b6b]"
            style={{ 
              fontFamily: "'Inter', sans-serif",
              fontSize: '1.125rem',
              fontWeight: 400,
              letterSpacing: '0.01em'
            }}
          >
            This page is under construction
          </p>

          {/* Email input and CTA button */}
          <div className="flex flex-col items-center gap-4 mt-12">
            <div className="relative w-full max-w-md">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                // Corrected TypeScript onChange handler
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-6 py-3 rounded-full bg-white/60 backdrop-blur-sm border border-[#e8dfd5] text-[#2a2a2a] placeholder:text-[#a8a8a8] focus:outline-none focus:ring-2 focus:ring-[#ffb88c]/30 transition-all"
                style={{ 
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.9375rem'
                }}
              />
            </div>
            
            <button
              onClick={handleNotify}
              disabled={isNotified || email.length === 0}
              className={`px-12 py-3.5 rounded-full border text-[#2a2a2a] transition-all shadow-[0_2px_8px_rgba(0,0,0,0.03)] 
                ${isNotified 
                  ? 'bg-green-500/10 border-green-500/30 text-green-700 cursor-not-allowed'
                  : 'bg-[#f9f5f1] border-[#e8dfd5] hover:bg-[#fff9f5] hover:border-[#dfc9b5] hover:shadow-[0_4px_12px_rgba(0,0,0,0.06)]'
                }`}
              style={{ 
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.875rem',
                fontWeight: 700,
                letterSpacing: '0.1em'
              }}
            >
              {isNotified ? 'NOTIFIED! THANK YOU' : 'NOTIFY ME'}
            </button>
          </div>

          {/* Instructional text */}
          <p 
            className="text-[#8a8a8a] mt-12"
            style={{ 
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.9375rem',
              fontWeight: 400,
              letterSpacing: '0.01em'
            }}
          >
            Stay in the loop — follow us on social media.
          </p>

          {/* Social media icons */}
          <div className="flex justify-center items-center gap-4 mt-8">
            {[
              { Icon: Twitter, label: 'Twitter' },
              { Icon: Instagram, label: 'Instagram' },
              { Icon: Linkedin, label: 'LinkedIn' },
              { Icon: Facebook, label: 'Facebook' },
              { Icon: Youtube, label: 'YouTube' },
              { Icon: Github, label: 'GitHub' }
            ].map(({ Icon, label }) => (
              <button
                key={label}
                className="w-12 h-12 rounded-full bg-[#f9f5f1] border border-[#e8dfd5] flex items-center justify-center text-[#2a2a2a] hover:bg-[#fff9f5] hover:border-[#dfc9b5] transition-all shadow-[0_2px_6px_rgba(0,0,0,0.02)] hover:shadow-[0_3px_10px_rgba(0,0,0,0.05)]"
                aria-label={label}
              >
                <Icon className="w-5 h-5" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Subtle bottom atmospheric glow */}
      <div 
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[200px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(220, 230, 240, 0.15) 0%, transparent 70%)',
          filter: 'blur(50px)',
        }}
      />
    </div>
  );
}