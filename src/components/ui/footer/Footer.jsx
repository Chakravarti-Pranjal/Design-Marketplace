import {
    FaFacebookF,
    FaLinkedinIn,
    FaInstagram,
    FaTwitter,
    FaPhoneAlt,
    FaWhatsapp,
  } from "react-icons/fa";
  import { MdEmail } from "react-icons/md";
  import { AiOutlineSend } from "react-icons/ai";

  
  export default function Footer() {
    return (
      <footer className="bg-[#1f2b33] text-white px-4 pt-10 w-full">
        <div className="w-11/12 mx-auto grid gap-8 md:gap-1 sm:grid-cols-2 lg:grid-cols-4 ">
          {/* Quick Link */}
          <div>
            <h4 className="font-semibold mb-4">Quick Link</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#" className="hover:underline">Privacy Policy</a></li>
              <li><a href="#" className="hover:underline">Login / Register</a></li>
              <li><a href="#" className="hover:underline">Terms Of Use</a></li>
              <li><a href="#" className="hover:underline">FAQ</a></li>
              <li><a href="#" className="hover:underline">Contact</a></li>
            </ul>
          </div>
  
          {/* Popular Service */}
          <div>
            <h4 className="font-semibold mb-4">Popular Service</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#" className="hover:underline">About Us</a></li>
              <li><a href="#" className="hover:underline">Blog</a></li>
            </ul>
          </div>
  
          {/* Contact Us */}
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <div className="space-y-2 text-sm text-gray-300">
              <div className="flex items-center gap-2"><MdEmail /> info@abcd.com</div>
              <div className="flex items-center gap-2"><FaPhoneAlt /> +91 111 222 3333</div>
              <div className="flex items-center gap-2"><FaWhatsapp /> +91 111 222 3333</div>
            </div>
            <h4 className="font-semibold mt-6 mb-2">Follow Us :</h4>
            <div className="flex gap-3 text-lg text-white">
              <a href="#" className="hover:text-gray-400"><FaFacebookF /></a>
              <a href="#" className="hover:text-gray-400"><FaLinkedinIn /></a>
              <a href="#" className="hover:text-gray-400"><FaInstagram /></a>
              <a href="#" className="hover:text-gray-400"><FaTwitter /></a>
            </div>
          </div>
  
          {/* Newsletter */}
          <div>
            <h4 className="font-semibold mb-4">Exclusive</h4>
            <p className="text-gray-300 text-sm mb-3">Subscribe our Newsletter</p>
            <p className="text-gray-400 text-sm mb-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <form className="flex flex-col sm:flex-row border border-gray-500 rounded overflow-hidden">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-transparent px-3 py-2 text-white outline-none flex-1"
              />
              <button
                type="submit"
                className=" cursor-pointer px-4 py-2  transition"
              >
                <AiOutlineSend className="text-gray-200 text-2xl" />
              </button>
            </form>
          </div>
        </div>
  
        <div className="text-center text-gray-400 text-sm mt-10 border-t border-gray-700 py-4 bg-[#222A2E]">
          © COPYRIGHT 2023 This Website - ALL RIGHTS RESERVED
        </div>
      </footer>
    );
  }
  