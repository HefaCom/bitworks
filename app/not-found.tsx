import Link from 'next/link';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0047AB] to-[#00C896] flex items-center justify-center px-4">
      <div className="text-center text-white max-w-2xl mx-auto">
        <div className="mb-8">
          <div className="text-9xl font-bold text-[#FFD700] mb-4">404</div>
          <div className="w-24 h-1 bg-[#FFD700] mx-auto rounded-full"></div>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Page Not Found
        </h1>
        
        <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
          Sorry, we couldn't find the page you're looking for. It might have been moved, deleted, or doesn't exist.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="bg-[#FFD700] text-[#1C1C1C] px-8 py-4 rounded-full font-bold text-lg hover:bg-[#E6C200] transition-colors flex items-center justify-center space-x-2"
          >
            <Home className="w-5 h-5" />
            <span>Go Home</span>
          </Link>
          
          <Link
            href="/services"
            className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-[#0047AB] transition-colors flex items-center justify-center space-x-2"
          >
            <span>View Services</span>
          </Link>
        </div>

        <div className="mt-12">
          <p className="text-white/80 mb-4">Looking for something specific?</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/services"
              className="text-white/80 hover:text-white transition-colors underline"
            >
              Our Services
            </Link>
            <Link
              href="/blog"
              className="text-white/80 hover:text-white transition-colors underline"
            >
              Blog
            </Link>
            <Link
              href="/contact"
              className="text-white/80 hover:text-white transition-colors underline"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

