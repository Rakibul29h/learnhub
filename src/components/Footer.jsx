import React from "react";
import Link from "next/link";
import { BookOpen, Globe, Settings } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-neutral text-neutral-content/60 py-16 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-neutral-content">
            <BookOpen size={24} className="text-primary" />
            <span className="text-2xl font-bold">LearnHub</span>
          </div>
          <p className="text-sm leading-relaxed max-w-xs">
            World-class learning for anyone, anywhere. Build your skills with
            courses designed to help you succeed in the digital age.
          </p>
          <div className="flex gap-4">
            <button className="w-10 h-10 rounded-full bg-neutral-content/10 flex items-center justify-center hover:bg-primary hover:text-primary-content transition-all">
              <Globe size={20} />
            </button>
            <button className="w-10 h-10 rounded-full bg-neutral-content/10 flex items-center justify-center hover:bg-primary hover:text-primary-content transition-all">
              <Settings size={20} />
            </button>
          </div>
        </div>
        <div>
          <h4 className="text-neutral-content font-bold mb-6">Explore</h4>
          <ul className="space-y-4 text-sm">
            <li>
              <Link href="/courses" className="hover:text-primary transition-colors">
                All Courses
              </Link>
            </li>
            <li>
              <button className="hover:text-primary transition-colors">
                Popular Courses
              </button>
            </li>
            <li>
              <button className="hover:text-primary transition-colors">
                Free Courses
              </button>
            </li>
            <li>
              <button className="hover:text-primary transition-colors">
                Become Instructor
              </button>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-neutral-content font-bold mb-6">Support</h4>
          <ul className="space-y-4 text-sm">
            <li>
              <button className="hover:text-primary transition-colors">
                Help Center
              </button>
            </li>
            <li>
              <button className="hover:text-primary transition-colors">
                Privacy Policy
              </button>
            </li>
            <li>
              <button className="hover:text-primary transition-colors">
                Terms of Service
              </button>
            </li>
            <li>
              <button className="hover:text-primary transition-colors">
                Contact Us
              </button>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-neutral-content font-bold mb-6">Newsletter</h4>
          <p className="text-sm mb-4">
            Stay updated with our latest news and courses.
          </p>
          <div className="flex gap-2 p-1 bg-neutral-content/5 rounded-xl border border-neutral-content/10">
            <input
              type="email"
              placeholder="Email"
              className="bg-transparent px-3 py-2 text-sm grow outline-none text-neutral-content"
            />
            <button className="bg-primary text-primary-content px-4 py-2 rounded-lg text-sm font-bold hover:opacity-90 transition-opacity">
              Join
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto pt-12 mt-12 border-t border-neutral-content/10 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-sm">© 2024 LearnHub Inc. All rights reserved.</p>
        <div className="flex gap-8 text-sm">
          <button className="hover:text-neutral-content transition-colors">
            Security
          </button>
          <button className="hover:text-neutral-content transition-colors">
            Cookies
          </button>
          <button className="hover:text-neutral-content transition-colors">
            Legal
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
