import React from 'react';
import { Link } from 'react-router-dom';
import { WindowIcon } from '@heroicons/react/24/outline';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white" role="contentinfo">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="flex items-center mb-4">
              <WindowIcon className="h-8 w-8 text-blue-400" />
              <span className="ml-2 text-xl font-bold">Crystal Clear Windows</span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed max-w-md">
              Professional window cleaning services across Australia. We provide reliable, 
              affordable, and high-quality window cleaning for residential and commercial properties.
            </p>
            <div className="mt-6 flex space-x-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-400 transition-colors duration-200"
                aria-label="Follow us on Facebook"
              >
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-400 transition-colors duration-200"
                aria-label="Follow us on Instagram"
              >
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12.017 0C8.396 0 8.025.016 6.624.08 5.224.145 4.297.356 3.488.602c-.83.25-1.507.598-2.194 1.285C.607 2.574.259 3.251.01 4.081-.238 4.89-.449 5.817-.514 7.217-.578 8.618-.594 8.989-.594 12.611c0 3.622.016 3.993.08 5.394.065 1.4.276 2.327.522 3.136.251.83.599 1.507 1.286 2.194.687.687 1.364 1.035 2.194 1.286.809.246 1.736.457 3.136.522 1.401.065 1.772.08 5.394.08 3.622 0 3.993-.016 5.394-.08 1.4-.065 2.327-.276 3.136-.522a5.888 5.888 0 002.194-1.286 5.888 5.888 0 001.286-2.194c.246-.809.457-1.736.522-3.136.065-1.401.08-1.772.08-5.394 0-3.622-.016-3.993-.08-5.394-.065-1.4-.276-2.327-.522-3.136a5.888 5.888 0 00-1.286-2.194A5.888 5.888 0 0020.533.602C19.724.356 18.797.145 17.397.08 15.996.016 15.625 0 12.017 0zm-.017 5.4c-3.659 0-6.6 2.941-6.6 6.6s2.941 6.6 6.6 6.6 6.6-2.941 6.6-6.6-2.941-6.6-6.6-6.6zm0 10.89c-2.368 0-4.29-1.922-4.29-4.29s1.922-4.29 4.29-4.29 4.29 1.922 4.29 4.29-1.922 4.29-4.29 4.29zm8.406-11.1c-.856 0-1.549-.693-1.549-1.549s.693-1.549 1.549-1.549 1.549.693 1.549 1.549-.693 1.549-1.549 1.549z" clipRule="evenodd" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-400 transition-colors duration-200"
                aria-label="Follow us on LinkedIn"
              >
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-blue-400 transition-colors duration-200">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-300 hover:text-blue-400 transition-colors duration-200">
                  Our Services
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-blue-400 transition-colors duration-200">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="space-y-2 text-gray-300 text-sm">
              <p>📧 info@crystalclearwindows.com.au</p>
              <p>📱 +61 400 123 456</p>
              <p>📍 Sydney, NSW Australia</p>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 Crystal Clear Windows. All rights reserved.
          </p>
          <div className="mt-4 md:mt-0">
            <Link to="/privacy" className="text-gray-400 hover:text-blue-400 transition-colors duration-200 text-sm">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;