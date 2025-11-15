import React from 'react' 
import { Link } from 'react-router-dom' 
import { 
  FacebookIcon, 
  TwitterIcon, 
  InstagramIcon, 
  MailIcon, 
  PhoneIcon, 
  MapPinIcon, 
} from 'lucide-react' 
export function Footer() { 
  return ( 
    <footer className="bg-gray-800 text-white pt-12 pb-8"> 
      <div className="container mx-auto px-4"> 
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"> 
          <div> 
            <h3 className="text-xl font-bold mb-4">BookHaven</h3> 
            <p className="text-gray-300 mb-4"> 
              Your destination for the best books across all genres. Discover 
              new authors and bestsellers at great prices. 
            </p> 
            <div className="flex space-x-4"> 
              <a href="#" className="text-gray-300 hover:text-white"> 
                <FacebookIcon className="h-5 w-5" /> 
              </a> 
              <a href="#" className="text-gray-300 hover:text-white"> 
                <TwitterIcon className="h-5 w-5" /> 
              </a> 
              <a href="#" className="text-gray-300 hover:text-white"> 
                <InstagramIcon className="h-5 w-5" /> 
              </a> 
            </div> 
          </div> 
          <div> 
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4> 
            <ul className="space-y-2"> 
              <li> 
                <Link 
                  to="/" 
                  className="text-gray-300 hover:text-white transition-colors" 
                > 
                  Home 
                </Link> 
              </li> 
              <li> 
                <Link 
                  to="/catalog" 
                  className="text-gray-300 hover:text-white transition-colors" 
                > 
                  Books 
                </Link> 
              </li> 
              <li> 
                <Link 
                  to="/catalog?category=Fiction" 
                  className="text-gray-300 hover:text-white transition-colors" 
                > 
                  Fiction 
                </Link> 
              </li> 
              <li> 
                <Link 
                  to="/catalog?category=Non-Fiction" 
                  className="text-gray-300 hover:text-white transition-colors" 
                > 
                  Non-Fiction 
                </Link> 
              </li> 
              <li> 
                <Link 
                  to="/cart" 
                  className="text-gray-300 hover:text-white transition-colors" 
                > 
                  Cart 
                </Link> 
              </li> 
            </ul> 
          </div> 
          <div> 
            <h4 className="text-lg font-semibold mb-4">Customer Service</h4> 
            <ul className="space-y-2"> 
              <li> 
                <a 
                  href="#" 
                  className="text-gray-300 hover:text-white transition-colors" 
                > 
                  Contact Us 
                </a> 
              </li> 
              <li> 
                <a 
                  href="#" 
                  className="text-gray-300 hover:text-white transition-colors" 
                > 
                  Shipping Policy 
                </a> 
              </li> 
              <li> 
                <a 
                  href="#" 
                  className="text-gray-300 hover:text-white transition-colors" 
                > 
                  Returns & Exchanges 
                </a> 
              </li> 
              <li> 
                <a 
                  href="#" 
                  className="text-gray-300 hover:text-white transition-colors" 
                > 
                  FAQs 
                </a> 
              </li> 
            </ul> 
          </div> 
          <div> 
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4> 
            <ul className="space-y-3"> 
              <li className="flex items-start"> 
                <MapPinIcon className="h-5 w-5 mr-2 mt-0.5 text-blue-400" /> 
                <span className="text-gray-300"> 
                  123 Book Street, Reading, RG1 1AA 
                </span> 
              </li> 
              <li className="flex items-center"> 
                <PhoneIcon className="h-5 w-5 mr-2 text-blue-400" /> 
                <span className="text-gray-300">+44 123 456 7890</span> 
              </li> 
              <li className="flex items-center"> 
                <MailIcon className="h-5 w-5 mr-2 text-blue-400" /> 
                <span className="text-gray-300">info@bookhaven.com</span> 
              </li> 
            </ul> 
          </div> 
        </div> 
        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-400 
text-sm"> 
          <p> 
            &copy; {new Date().getFullYear()} BookHaven. All rights reserved. 
          </p> 
        </div> 
      </div> 
    </footer> 
  ) 
} 