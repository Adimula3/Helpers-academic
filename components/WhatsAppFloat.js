'use client';

import { useEffect, useState } from 'react';
import Icon from './Icons';
import { whatsappLink } from '@/config/site';

// Floating WhatsApp button that appears after a little scroll.
export default function WhatsAppFloat() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Helpers on WhatsApp"
      className={`fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full bg-[#25D366] py-3 pl-3 pr-4 text-white shadow-[0_12px_32px_-8px_rgba(37,211,102,0.7)] transition-all duration-300 hover:bg-[#1faa52] ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
    >
      <span className="relative flex h-6 w-6 items-center justify-center">
        <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-white/60" />
        <Icon name="whatsapp" className="relative h-6 w-6" />
      </span>
      <span className="hidden text-sm font-bold sm:inline">Chat with us</span>
    </a>
  );
}
