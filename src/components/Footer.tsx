import React from 'react'
import { Mail, Phone, MapPin, Facebook, Instagram, Youtube, Linkedin } from "lucide-react";

const Footer = () => {
  return (
   <footer className='bg-black text-gray-400 py-12'>
    <div className='max-w-6x1 mx-auto grid grid-cols-1
    sm:grid-cols-2 lg:grid-cols-4 gap-8 px-4 sm:px-6 lg:px-8'>
  {/* About Us */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">About Us</h3>
          <p className="text-sm leading-relaxed">
            At <span className="text-white font-medium">Harmonia Music School</span>, 
            we inspire creativity through the universal language of music. 
            Our mission is to empower students with the skills and confidence 
            to achieve their musical goals — from foundational theory to performance.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:text-white transition">Home</a></li>
            <li><a href="/courses" className="hover:text-white transition">Courses</a></li>
            <li><a href="/webinars" className="hover:text-white transition">Webinars</a></li>
            <li><a href="/faculty" className="hover:text-white transition">Faculty</a></li>
            <li><a href="/contact" className="hover:text-white transition">Contact</a></li>
          </ul>
        </div>

        {/* Follow Us */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Follow Us</h3>
          <ul className="flex space-x-4">
            <li>
              <a href="https://facebook.com/harmoniamusicschool" target="_blank" rel="noreferrer">
                <Facebook className="w-5 h-5 hover:text-blue-500 transition" />
              </a>
            </li>
            <li>
              <a href="https://instagram.com/harmoniamusicschool" target="_blank" rel="noreferrer">
                <Instagram className="w-5 h-5 hover:text-pink-500 transition" />
              </a>
            </li>
            <li>
              <a href="https://youtube.com/@harmoniamusicschool" target="_blank" rel="noreferrer">
                <Youtube className="w-5 h-5 hover:text-red-500 transition" />
              </a>
            </li>
            <li>
              <a href="https://linkedin.com/company/harmoniamusicschool" target="_blank" rel="noreferrer">
                <Linkedin className="w-5 h-5 hover:text-blue-400 transition" />
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Us */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Contact Us</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 mt-1" />
              <span>123 Harmony Avenue, Suite 200, New York, NY 10001</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <a href="tel:+15551234567" className="hover:text-white transition">+1 (555) 123-4567</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              <a href="mailto:info@harmoniamusicschool.com" className="hover:text-white transition">
                info@harmoniamusicschool.com
              </a>
            </li>
            <li className="pt-2 text-sm text-gray-400">Mon–Fri: 9:00 AM – 6:00 PM</li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Harmonia Music School. All rights reserved.
      </div>
      
   
   </footer>
  )
}

export default Footer