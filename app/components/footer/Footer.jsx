"use client";

import React from "react";
import {
  FaGithub,
  FaInstagram,
  FaTwitter,
  FaLinkedin,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12">

        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

         
          <div>
            <h2 className="text-xl font-semibold text-white mb-3">
              RecipeHub
            </h2>
            <p className="text-sm text-gray-400 leading-relaxed">
              Discover delicious meals from around the world. 
              Search, explore cuisines, and find your next favorite recipe.
            </p>
          </div>

         
          <div>
            <h3 className="text-white font-medium mb-3">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white transition cursor-pointer">
                Home
              </li>
              <li className="hover:text-white transition cursor-pointer">
                Cuisines
              </li>
              <li className="hover:text-white transition cursor-pointer">
                Search Recipes
              </li>
              <li className="hover:text-white transition cursor-pointer">
                Contact
              </li>
            </ul>
          </div>

          
          <div>
            <h3 className="text-white font-medium mb-3">
              Follow Us
            </h3>

            <div className="flex gap-4 text-lg">
              <FaGithub className="hover:text-white transition cursor-pointer" />
              <FaInstagram className="hover:text-white transition cursor-pointer" />
              <FaTwitter className="hover:text-white transition cursor-pointer" />
              <FaLinkedin className="hover:text-white transition cursor-pointer" />
            </div>
          </div>

        </div>

        
        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} RecipeHub. All rights reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;
