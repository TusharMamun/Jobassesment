import React from 'react';
import footerimage1 from '../../assets/FooterImage.jpg'

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#0b0b0b] text-white">
      <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <div className="flex min-h-[420px] flex-col justify-between">
          {/* Top Right Big Text */}
          <div className="flex justify-center">
            <div className="text-right leading-none">
              <h2 className="text-[48px] font-light tracking-[-0.03em] text-white/85 sm:text-[64px] md:text-[80px] lg:text-[88px]">
                Let’s
              </h2>
              <h2 className="-mt-2 text-[44px] font-light tracking-[-0.03em] text-white/15 sm:text-[60px] md:text-[76px] lg:text-[82px]">
                talk now
              </h2>
            </div>
          </div>

          {/* Bottom Content */}
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-[160px_1fr] lg:grid-cols-[160px_180px_1fr] lg:items-end">
            {/* Left Image */}
            <div className="relative w-[140px] overflow-hidden rounded-[12px] group">
              <img
                src={footerimage1}
                alt="Footer preview"
                className="h-[140px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>

            {/* Menu Links */}
            <div>
              <h4 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.1em] text-white/40">
                Navigation
              </h4>
              <div className="flex flex-col gap-2.5">
                <a 
                  href="#" 
                  className="text-[14px] text-white/80 transition-all duration-200 hover:text-white hover:translate-x-1 inline-block"
                >
                  About Us
                </a>
                <a 
                  href="#" 
                  className="text-[14px] text-white/80 transition-all duration-200 hover:text-white hover:translate-x-1 inline-block"
                >
                  Journal
                </a>
                <a 
                  href="#" 
                  className="text-[14px] text-white/80 transition-all duration-200 hover:text-white hover:translate-x-1 inline-block"
                >
                  FAQ
                </a>
                <a 
                  href="#" 
                  className="text-[14px] text-white/80 transition-all duration-200 hover:text-white hover:translate-x-1 inline-block"
                >
                  Get In Touch
                </a>
                <a 
                  href="#" 
                  className="text-[14px] text-white/80 transition-all duration-200 hover:text-white hover:translate-x-1 inline-block"
                >
                  Careers
                </a>
              </div>
            </div>

            {/* Right Info */}
            <div className="max-w-[360px]">
              <p className="mb-5 text-[12px] sm:text-[13px] leading-[1.6] text-white/60">
                We're a studio for future-driven ideas, where bold visions meet
                thoughtful design. We create modern digital experiences with
                clarity, emotion, and purpose.
              </p>

              <div className="space-y-1.5 text-[12px] sm:text-[13px] text-white/80">
                <p className="flex items-center gap-2">
                  <svg className="w-3.5 h-3.5 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <a href="mailto:info@example.com" className="hover:text-white transition-colors">info@example.com</a>
                </p>
                <p className="flex items-center gap-2">
                  <svg className="w-3.5 h-3.5 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <a href="tel:+123456789000" className="hover:text-white transition-colors">+123 456 789 000</a>
                </p>
                <p className="flex items-center gap-2">
                  <svg className="w-3.5 h-3.5 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>123 New York, USA</span>
                </p>
              </div>

              {/* Social Icons */}
              <div className="mt-6 flex items-center gap-3">
                <a
                  href="#"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 text-[11px] font-medium text-white/70 transition-all duration-200 hover:border-white/50 hover:bg-white hover:text-black hover:scale-110"
                  aria-label="Facebook"
                >
                  f
                </a>
                <a
                  href="#"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 text-[11px] font-medium text-white/70 transition-all duration-200 hover:border-white/50 hover:bg-white hover:text-black hover:scale-110"
                  aria-label="Twitter"
                >
                  X
                </a>
                <a
                  href="#"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 text-[11px] font-medium text-white/70 transition-all duration-200 hover:border-white/50 hover:bg-white hover:text-black hover:scale-110"
                  aria-label="LinkedIn"
                >
                  in
                </a>
                <a
                  href="#"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 text-[11px] font-medium text-white/70 transition-all duration-200 hover:border-white/50 hover:bg-white hover:text-black hover:scale-110"
                  aria-label="Instagram"
                >
                  ig
                </a>
              </div>
            </div>
          </div>

          {/* Copyright Bar */}
          <div className="mt-12 pt-6 border-t border-white/10">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-3 text-[11px] text-white/40">
              <p>© {currentYear} Your Company Name. All rights reserved.</p>
              <div className="flex gap-4">
                <a href="#" className="hover:text-white/60 transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white/60 transition-colors">Terms of Service</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;