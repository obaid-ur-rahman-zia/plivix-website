import React from "react";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Github,
  ArrowUp,
  Music2,
  Briefcase,
} from "lucide-react";
import Image from "next/image";
import Button from "../common/Button";
import Link from "next/link";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const pages = [
    { label: "Home", link: "/" },
    { label: "About", link: "/about" },
    { label: "Services", link: "/services" },
    { label: "Internships", link: "/internships" },
    { label: "Contact", link: "/contact" },
  ];

  return (
    <footer className="relative bg-gradient-to-br from-primary-white via-primary-white to-white text-black overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-r from-black to-primary opacity-20"></div>
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <defs>
            <pattern
              id="grid"
              width="10"
              height="10"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 10 0 L 0 0 0 10"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative z-0">
        {/* Main Footer Content */}
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Company Info */}
            <div className="space-y-6">
              <div className="space-y-4">
                <Image
                  src={"/images/logo/logo-transparent-2.png"}
                  alt="Plivix Logo"
                  width={200}
                  height={300}
                />
                <p className="text-gray-800 leading-relaxed">
                  Software that runs your business. ERP, web, mobile and AI
                  software for growing companies in Bangladesh, Pakistan and
                  abroad. One senior team, one fixed price.
                </p>
              </div>

              {/* Social Media */}
              <div className="flex flex-wrap gap-4">
                {[
                  {
                    Icon: Facebook,
                    label: "Facebook",
                    href: "https://www.facebook.com/profile.php?id=61578753765274&sk=about",
                    color: "hover:text-blue-500",
                  },
                  {
                    Icon: Twitter,
                    label: "X (Twitter)",
                    href: "https://x.com/plivix_tech",
                    color: "hover:text-sky-400",
                  },
                  {
                    Icon: Instagram,
                    label: "Instagram",
                    href: "https://www.instagram.com/plivix_tech/",
                    color: "hover:text-pink-500",
                  },
                  {
                    Icon: Linkedin,
                    label: "LinkedIn",
                    href: "https://www.linkedin.com/company/plivix",
                    color: "hover:text-blue-600",
                  },
                  {
                    Icon: Music2,
                    label: "TikTok",
                    href: "https://www.tiktok.com/@plivix.tech",
                    color: "hover:text-pink-400",
                  },
                  {
                    Icon: Briefcase,
                    label: "Upwork",
                    href: "https://www.upwork.com/agencies/1999368918152387209/",
                    color: "hover:text-green-500",
                  },
                  // { Icon: Github, href: '#', color: 'hover:text-gray-400' }
                ].map(({ Icon, label, href, color }, index) => (
                  <a
                    key={index}
                    href={href}
                    aria-label={label}
                    title={label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-2 bg-dark-blue rounded-full text-white transition-all duration-300 hover:scale-110 hover:bg-gray-700 ${color} group`}
                  >
                    <Icon className="w-5 h-5 transition-transform group-hover:rotate-12" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-6">
              <h4 className="text-xl text-dark-blue !font-primary">
                Quick Links
              </h4>
              <ul className="space-y-3">
                {pages.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.link}
                      className="text-gray-700 hover:text-black transition-colors duration-300 hover:translate-x-1 inline-block relative group"
                    >
                      <span className="relative z-0">{link.label}</span>
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-dark-blue transition-all duration-300 group-hover:w-full"></span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="space-y-6">
              <h4 className="text-xl text-dark-blue !font-primary">Services</h4>
              <ul className="space-y-3">
                {[
                  "Software Development",
                  "Mobile Apps",
                  "AI Systems & Automation",
                  "Machine Learning",
                  "Data Science",
                  "Plivix ERP",
                ].map((service) => (
                  <li key={service}>
                    <Link
                      href="/services"
                      className="text-gray-700 hover:text-black transition-colors duration-300 hover:translate-x-1 inline-block relative group"
                    >
                      <span className="relative z-0">{service}</span>
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-dark-blue transition-all duration-300 group-hover:w-full"></span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <h4 className="text-xl text-dark-blue !font-primary">
                Contact Info
              </h4>
              <div className="space-y-4">
                <div className="flex items-center space-x-3 group cursor-pointer">
                  <div className="p-2 bg-dark-blue text-white rounded-lg group-hover:bg-blue-500 transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  <span className="text-gray-800 group-hover:text-black transition-colors">
                    contact@plivix-tech.com
                  </span>
                </div>
                <div className="flex items-center space-x-3 text-white group cursor-pointer">
                  <div className="p-2 bg-dark-blue rounded-lg group-hover:bg-green-500 transition-colors">
                    <Phone className="w-4 h-4" />
                  </div>
                  <span className="text-gray-800 group-hover:text-black transition-colors">
                    +880 1641 682637 (BD)
                    <br />
                    +92 370 6014905 (PK)
                  </span>
                </div>
                <div className="flex items-center space-x-3 group  text-white cursor-pointer">
                  <div className="p-2 bg-dark-blue rounded-lg group-hover:bg-red-500 transition-colors">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <span className="text-gray-800 group-hover:text-black transition-colors">
                    Registered in Bangladesh · Operating in Bangladesh and
                    Pakistan
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="">
          <div className="max-w-7xl mx-auto px-6 py-8">
            <div className="flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0">
              <div className="text-center md:text-left">
                <h5 className="text-lg !font-primary text-primary mb-2">
                  Stay Updated
                </h5>
                <p className="text-gray-800">
                  Get the latest news and updates delivered to your inbox
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 flex-1 md:w-64"
                />
                <Button className="text-center">Subscribe</Button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className=" bg-black backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-6 py-6">
            <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
              <p className="text-gray-400 text-sm">
                © {new Date().getFullYear()} Plivix Technologies. All rights reserved.
              </p>
              <div className="flex items-center space-x-6">
                <a
                  href="#"
                  className="text-gray-400 hover:text-white text-sm transition-colors"
                >
                  Privacy Policy
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white text-sm transition-colors"
                >
                  Terms of Service
                </a>
                <button
                  onClick={scrollToTop}
                  className="p-2 bg-primary-white hover:bg-primary rounded-full transition-all duration-300 hover:scale-110 group"
                >
                  <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
