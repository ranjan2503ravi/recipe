"use client";
import React, { useState } from "react";
import Image from "next/image";
import { MdOutlineMenu } from "react-icons/md";
import Search from "../searcbox/Search";
import { CiLight } from "react-icons/ci";
import { IoMdCart } from "react-icons/io";
import { MdEmail } from "react-icons/md";
import { IoNotificationsSharp } from "react-icons/io5";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/nextjs";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full bg-white shadow-sm border-b border-gray-200  fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16">
       
        <div className="flex items-center gap-4">
          <Image
            src="/images/looka_logo_black.svg"
            alt="Logo"
            width={120}
            height={40}
            priority
            className="object-contain"
          />

          
          <div className="hidden sm:block w-48 md:w-64">
            <Search />
          </div>
        </div>

       
        <div className="flex items-center gap-2 sm:gap-4">
          
          <div className="hidden sm:flex items-center gap-2 md:gap-4">
            <button className="w-10 h-10 flex items-center justify-center text-xl text-gray-600 rounded-full hover:bg-gray-200 transition">
              <CiLight />
            </button>
            <button className="w-10 h-10 flex items-center justify-center text-xl text-gray-600 rounded-full hover:bg-gray-200 transition">
              <IoMdCart />
            </button>
            <button className="w-10 h-10 flex items-center justify-center text-xl text-gray-600 rounded-full hover:bg-gray-200 transition">
              <MdEmail />
            </button>
            <button className="w-10 h-10 flex items-center justify-center text-xl text-gray-600 rounded-full hover:bg-gray-200 transition">
              <IoNotificationsSharp />
            </button>
          </div>

          
          <SignedOut>
            <div className="hidden sm:flex items-center gap-2 md:gap-3">
              <SignInButton>
                <button className="text-sm font-medium text-gray-600 hover:text-black transition">
                  Sign In
                </button>
              </SignInButton>
              <SignUpButton>
                <button className="bg-black hover:bg-gray-800 text-white text-sm font-medium px-4 py-2 rounded-full transition">
                  Sign Up
                </button>
              </SignUpButton>
            </div>
          </SignedOut>

          <SignedIn>
            <div className="hidden sm:flex items-center gap-2 md:gap-3">
              <Image
                src="/images/IMG12.jpg"
                alt="Profile"
                width={30}
                height={30}
                className="rounded-full object-cover border"
              />
              <UserButton afterSignOutUrl="/" />
            </div>
          </SignedIn>

         
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="sm:hidden w-10 h-10 flex items-center justify-center text-xl text-gray-600 rounded-full hover:bg-gray-200 transition"
          >
            <MdOutlineMenu />
          </button>
        </div>
      </div>

      
      <div
        className={`sm:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t border-gray-200 transition-all duration-300 ease-in-out transform ${
          menuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0 pointer-events-none"
        } overflow-hidden`}
      >
        <div className="flex flex-col gap-4 px-4 py-4">
          
          <div className="w-full">
            <Search />
          </div>

         
          <div className="flex justify-between items-center w-full">
           
            <div className="flex gap-2">
              <SignedOut>
                <SignInButton>
                  <button className="bg-gray-100 text-gray-800 py-2 px-3 rounded-md font-medium text-sm">
                    Sign In
                  </button>
                </SignInButton>
                <SignUpButton>
                  <button className="bg-black text-white py-2 px-3 rounded-md font-medium text-sm">
                    Sign Up
                  </button>
                </SignUpButton>
              </SignedOut>

              <SignedIn>
                <div className="flex items-center gap-2">
                  <Image
                    src="/images/IMG12.jpg"
                    alt="Profile"
                    width={30}
                    height={30}
                    className="rounded-full object-cover border"
                  />
                  <UserButton afterSignOutUrl="/" />
                </div>
              </SignedIn>
            </div>

          
            <div className="flex gap-4">
              <CiLight className="text-xl" />
              <IoMdCart className="text-xl" />
              <MdEmail className="text-xl" />
              <IoNotificationsSharp className="text-xl" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
