import Link from "next/link";
import {
  Mountain,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
} from "lucide-react";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#144736] text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div>
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <Mountain className="w-8 h-8" />
              <span className="text-2xl font-bold">ExpedNepal</span>
            </Link>
            <p className="text-gray-300 text-sm leading-relaxed">
              Experience the thrill of adventure in the heart of the Himalayas.
              Explore pristine mountains, rich culture, and unforgettable
              journeys.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/expeditions"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Expeditions
                </Link>
              </li>
              <li>
                <Link
                  href="/aboutus"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contactus"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Expedition Types */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Expeditions</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="/expeditions"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Mountain Climbing
                </a>
              </li>
              <li>
                <a
                  href="/expeditions"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Trekking
                </a>
              </li>
              <li>
                <a
                  href="/expeditions"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Hiking
                </a>
              </li>
              <li>
                <a
                  href="/expeditions"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Adventure Tours
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 shrink-0" />
                <span className="text-gray-300 text-sm">Kathmandu, Nepal</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 shrink-0" />
                <a
                  href="tel:+977123456789"
                  className="text-gray-300 hover:text-white transition-colors text-sm"
                >
                  +977 1 2345 6789
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 shrink-0" />
                <a
                  href="mailto:info@expednepal.com"
                  className="text-gray-300 hover:text-white transition-colors text-sm"
                >
                  info@expednepal.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-600 my-8"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row items-center justify-between">
          <p className="text-gray-300 text-sm mb-4 md:mb-0">
            © {currentYear} ExpedNepal. All rights reserved.
          </p>

          {/* Social Links */}
          <div className="flex items-center space-x-4">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-white transition-colors"
              aria-label="Facebook"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-white transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-white transition-colors"
              aria-label="Twitter"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-white transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
