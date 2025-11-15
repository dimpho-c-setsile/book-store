import React, { useState } from 'react' 
import { Link } from 'react-router-dom' 
import { ShoppingBagIcon, SearchIcon, MenuIcon, XIcon } from 'lucide-react' 
import { useCart } from '../context/CartContext' 
export function Header() { 
  const { getItemCount } = useCart() 
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false) 
  return ( 
    <header className="bg-white shadow-sm sticky top-0 z-10"> 
      <div className="container mx-auto px-4 py-4"> 
        <div className="flex items-center justify-between"> 
          <Link to="/" className="text-2xl font-bold text-blue-600"> 
            BookHaven 
          </Link> 
          <div className="hidden md:flex items-center space-x-8"> 
            <nav className="flex items-center space-x-6"> 
              <Link 
                to="/" 
                className="text-gray-700 hover:text-blue-600 transition-colors" 
              > 
                Home 
              </Link> 
              <Link 
                to="/catalog" 
                className="text-gray-700 hover:text-blue-600 transition-colors" 
              > 
                Books 
              </Link> 
              <div className="relative group"> 
                <button className="text-gray-700 hover:text-blue-600 transition-colors"> 
                  Categories 
                </button> 
                <div className="absolute left-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 
z-10 hidden group-hover:block"> 
                  <Link 
                    to="/catalog?category=Fiction" 
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" 
                  > 
                    Fiction 
                  </Link> 
                  <Link 
                    to="/catalog?category=Non-Fiction" 
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" 
                  > 
                    Non-Fiction 
                  </Link> 
                  <Link 
                    to="/catalog?category=Science Fiction" 
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" 
                  > 
                    Science Fiction 
                  </Link> 
                  <Link 
                    to="/catalog?category=Mystery" 
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" 
                  > 
                    Mystery 
                  </Link> 
                </div> 
              </div> 
            </nav> 
            <div className="flex items-center space-x-4"> 
              <div className="relative hidden sm:block"> 
                <input 
                  type="text" 
                  placeholder="Search books..." 
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-full text-sm 
focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                /> 
                <SearchIcon className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" /> 
              </div> 
              <Link to="/cart" className="relative"> 
                <ShoppingBagIcon className="h-6 w-6 text-gray-700 hover:text-blue-600 
transition-colors" /> 
                {getItemCount() > 0 && ( 
                  <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs 
rounded-full h-5 w-5 flex items-center justify-center"> 
                    {getItemCount()} 
                  </span> 
                )} 
              </Link> 
            </div> 
          </div> 
          <div className="md:hidden flex items-center"> 
            <Link to="/cart" className="relative mr-4"> 
              <ShoppingBagIcon className="h-6 w-6 text-gray-700" /> 
              {getItemCount() > 0 && ( 
                <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs 
rounded-full h-5 w-5 flex items-center justify-center"> 
                  {getItemCount()} 
                </span> 
              )} 
            </Link> 
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
              className="text-gray-700" 
            > 
              {mobileMenuOpen ? ( 
                <XIcon className="h-6 w-6" /> 
              ) : ( 
                <MenuIcon className="h-6 w-6" /> 
              )} 
            </button> 
          </div> 
        </div> 
      </div> 
      {/* Mobile menu */} 
      {mobileMenuOpen && ( 
        <div className="md:hidden bg-white border-t"> 
          <div className="container mx-auto px-4 py-3"> 
            <div className="flex flex-col space-y-3"> 
              <div className="relative"> 
                <input 
                  type="text" 
                  placeholder="Search books..." 
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full text-sm 
focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                /> 
                <SearchIcon className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" /> 
              </div> 
              <nav className="flex flex-col space-y-3"> 
                <Link 
                  to="/" 
                  className="text-gray-700 hover:text-blue-600 transition-colors" 
                > 
                  Home 
                </Link> 
                <Link 
                  to="/catalog" 
                  className="text-gray-700 hover:text-blue-600 transition-colors" 
                > 
                  Books 
                </Link> 
                <button className="text-left text-gray-700 hover:text-blue-600 transition-colors"> 
                  Categories 
                </button> 
                <div className="pl-4 flex flex-col space-y-2"> 
                  <Link 
                    to="/catalog?category=Fiction" 
                    className="text-gray-600 hover:text-blue-600 transition-colors" 
                  > 
                    Fiction 
                  </Link> 
                  <Link 
                    to="/catalog?category=Non-Fiction" 
                    className="text-gray-600 hover:text-blue-600 transition-colors" 
                  > 
                    Non-Fiction 
                  </Link> 
                  <Link 
                    to="/catalog?category=Science Fiction" 
                    className="text-gray-600 hover:text-blue-600 transition-colors" 
                  > 
                    Science Fiction 
                  </Link> 
                  <Link 
                    to="/catalog?category=Mystery" 
                    className="text-gray-600 hover:text-blue-600 transition-colors" 
                  > 
                    Mystery 
                  </Link> 
                </div> 
              </nav> 
            </div> 
          </div> 
        </div> 
      )} 
    </header> 
  ) 
} 