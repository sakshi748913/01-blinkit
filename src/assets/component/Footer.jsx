import React from 'react'
import { FaInstagramSquare } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa6";
import { FaSquareXTwitter } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa";
const Footer = () => {
  return (
   <div >
    <footer class="bg-white border-t border-gray-100 pt-12 pb-8  ">
    <div class="max-w-7xl mx-auto">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        <div>
          <h4 class="font-bold text-gray-900 mb-4">Useful Links</h4>
          <div class="grid grid-cols-2 gap-y-2 text-sm text-gray-500">
            <a href="#" class="hover:text-black">Blog</a>
            <a href="#" class="hover:text-black">Partner</a>
            <a href="#" class="hover:text-black">Privacy</a>
            <a href="#" class="hover:text-black">Franchise</a>
            <a href="#" class="hover:text-black">Terms</a>
            <a href="#" class="hover:text-black">Seller</a>
            <a href="#" class="hover:text-black">FAQs</a>
            <a href="#" class="hover:text-black">Warehouse</a>
            <a href="#" class="hover:text-black">Security</a>
            <a href="#" class="hover:text-black">Deliver</a>
            <a href="#" class="hover:text-black">Contact</a>
            <a href="#" class="hover:text-black">Resources</a>
          </div>
        </div>
        <div class="md:col-span-3">
          <div class="flex gap-2 items-center mb-4">
            <h4 class="font-bold text-gray-900">Categories</h4>
            <a href="#" class="text-green-600 text-base font-semibold">see all</a>
          </div>
          <div class="grid grid-cols-2 md:grid-cols-3 gap-y-2 text-base text-gray-500">
            <a href="#" class="hover:text-black">Vegetables & Fruits</a>
            <a href="#" class="hover:text-black">Dairy & Breakfast</a>
            <a href="#" class="hover:text-black">Munchies</a>
            <a href="#" class="hover:text-black">Cold Drinks & Juices</a>
            <a href="#" class="hover:text-black">Instant & Frozen Food</a>
            <a href="#" class="hover:text-black">Tea, Coffee & Milk Drinks</a>
            <a href="#" class="hover:text-black">Bakery & Biscuits</a>
            <a href="#" class="hover:text-black">Sweet Tooth</a>
            <a href="#" class="hover:text-black">Atta, Rice & Dal</a>
            <a href="#" class="hover:text-black">Dry Fruits, Masala & Oil</a>
            <a href="#" class="hover:text-black">Sauces & Spreads</a>
            <a href="#" class="hover:text-black">Chicken, Meat & Fish</a>
          </div>
        </div>
      </div>

      <div class="flex flex-col md:flex-row justify-between items-center border-t border-gray-50 pt-8 gap-6">
        <p class="text-[13px] text-gray-400">© Blink Commerce Private Limited, 2016-2026</p>
        
        <div class="flex items-center gap-4">
          <span class="text-xs font-bold text-gray-600">Download App</span>
         <img className='h-8' src="https://blinkit.com/d61019073b700ca49d22.png" alt="" />
         <img  className='h-8' src="https://blinkit.com/8ed033800ea38f24c4f0.png" alt="" />
        </div>

        <div class="flex gap-4 grayscale opacity-70">
          
         <FaInstagramSquare class="w-8 h-8" />
         <FaLinkedinIn class="w-8 h-8 "/>
         <FaSquareXTwitter class="w-8 h-8 "/>
         <FaFacebook  class="w-8 h-8 "/>
        </div>
      </div>

      <p class="text-[15px] text-gray-400 mt-8 leading-relaxed">
        "Blinkit" is owned & managed by "Blink Commerce Private Limited" and is not related, linked or interconnected in whatsoever manner or nature, to "GROFFR.COM" which is a real estate services business operated by "Redstone Consultancy Services Private Limited".
      </p>
    </div>
  </footer>
   </div> 
 
  )
}

export default Footer
