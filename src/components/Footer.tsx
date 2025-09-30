import React from 'react';
import { BookOpen, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-white transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center">
              <BookOpen className="h-8 w-8 text-blue-400 mr-2" />
              <span className="font-bold text-xl">IELTS Excellence</span>
            </div>
            <p className="text-gray-300 dark:text-gray-400 leading-relaxed">
              Your trusted partner for IELTS success. We've helped over 15,000 students 
              achieve their dream band scores with our proven methodology.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-6 w-6 text-gray-400 dark:text-gray-500 hover:text-blue-400 cursor-pointer transition-colors" />
              <Twitter className="h-6 w-6 text-gray-400 dark:text-gray-500 hover:text-blue-400 cursor-pointer transition-colors" />
              <Instagram className="h-6 w-6 text-gray-400 dark:text-gray-500 hover:text-blue-400 cursor-pointer transition-colors" />
              <Linkedin className="h-6 w-6 text-gray-400 dark:text-gray-500 hover:text-blue-400 cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold">Quick Links</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-300 dark:text-gray-400 hover:text-white transition-colors">Home</a></li>
              <li><a href="#" className="text-gray-300 dark:text-gray-400 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="text-gray-300 dark:text-gray-400 hover:text-white transition-colors">Courses</a></li>
              <li><a href="#" className="text-gray-300 dark:text-gray-400 hover:text-white transition-colors">Mock Tests</a></li>
              <li><a href="#" className="text-gray-300 dark:text-gray-400 hover:text-white transition-colors">Success Stories</a></li>
              <li><a href="#" className="text-gray-300 dark:text-gray-400 hover:text-white transition-colors">Blog</a></li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold">Our Services</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-300 dark:text-gray-400 hover:text-white transition-colors">Speaking Practice</a></li>
              <li><a href="#" className="text-gray-300 dark:text-gray-400 hover:text-white transition-colors">Writing Assessment</a></li>
              <li><a href="#" className="text-gray-300 dark:text-gray-400 hover:text-white transition-colors">Reading Comprehension</a></li>
              <li><a href="#" className="text-gray-300 dark:text-gray-400 hover:text-white transition-colors">Listening Skills</a></li>
              <li><a href="#" className="text-gray-300 dark:text-gray-400 hover:text-white transition-colors">Band Score Prediction</a></li>
              <li><a href="#" className="text-gray-300 dark:text-gray-400 hover:text-white transition-colors">Expert Tutoring</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold">Contact Us</h3>
            <div className="space-y-4">
              <div className="flex items-center">
                <Mail className="h-5 w-5 text-blue-400 mr-3" />
                <span className="text-gray-300 dark:text-gray-400">info@ieltsexcellence.com</span>
              </div>
              <div className="flex items-center">
                <Phone className="h-5 w-5 text-blue-400 mr-3" />
                <span className="text-gray-300 dark:text-gray-400">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-start">
                <MapPin className="h-5 w-5 text-blue-400 mr-3 mt-0.5" />
                <span className="text-gray-300 dark:text-gray-400">
                  123 Education Street,<br />
                  Learning District,<br />
                  New York, NY 10001
                </span>
              </div>
            </div>

            <div className="pt-4">
              <h4 className="font-semibold mb-3">Office Hours</h4>
              <p className="text-gray-300 dark:text-gray-400 text-sm">
                Monday - Friday: 9:00 AM - 8:00 PM<br />
                Saturday: 10:00 AM - 6:00 PM<br />
                Sunday: 12:00 PM - 5:00 PM
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 dark:border-gray-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 dark:text-gray-500 text-sm">
              © 2025 IELTS Excellence. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 dark:text-gray-500 hover:text-white text-sm transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-400 dark:text-gray-500 hover:text-white text-sm transition-colors">Terms of Service</a>
              <a href="#" className="text-gray-400 dark:text-gray-500 hover:text-white text-sm transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;