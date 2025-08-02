import React from "react";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-12 border-t-4 border-black">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between gap-12">
          <div className="md:w-1/4">
            <h3 className="text-2xl font-bold uppercase mb-4">React Blog</h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Culpa id
              tenetur sequi fuga rem soluta voluptates impedit adipisci.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold uppercase border-b-2 border-white mb-4">
              Company
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:underline">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold uppercase border-b-2 border-white mb-4">
              Blog
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:underline">
                  Getting Started
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Flexbox Tips
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Productivity with Tailwind
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Responsive Design
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  See More
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold uppercase border-b-2 border-white mb-4">
              Connect
            </h4>
            <ul className="flex gap-4">
              <li>
                <a href="#" className="hover:text-emerald-400">
                  Twitter
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-emerald-400">
                  Instagram
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-emerald-400">
                  YouTube
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
