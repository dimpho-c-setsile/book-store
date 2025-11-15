import React from 'react' 
import { Link } from 'react-router-dom' 
import { BookOpenIcon, BookmarkIcon, TruckIcon } from 'lucide-react' 
import { books } from '../data/books' 
import { BookGrid } from '../components/BookGrid' 
import { Button } from '../Components/button' 
export function Home() { 
  const featuredBooks = books.filter((book) => book.featured) 
  return ( 
    <div className="bg-white"> 
      {/* Hero Section */} 
      <section className="relative bg-blue-600 text-white"> 
        <div className="absolute inset-0 opacity-20 
bg-[url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?ixlib=rb-4.0.3&i
 xid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=20
 00&q=80')]"></div> 
        <div className="container mx-auto px-4 py-16 md:py-24 relative z-10"> 
          <div className="max-w-2xl"> 
            <h1 className="text-4xl md:text-5xl font-bold mb-4"> 
              Discover Your Next Favorite Book 
            </h1> 
            <p className="text-xl mb-8"> 
              Explore our vast collection of bestsellers, new releases, and 
              timeless classics. 
            </p> 
            <div className="flex flex-wrap gap-4"> 
              <Link to="/catalog"> 
                <Button variant="primary" size="lg"> 
                  Browse Books 
                </Button> 
              </Link> 
              <Link to="/catalog?category=Fiction"> 
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="bg-transparent text-white border-white hover:bg-white 
hover:text-blue-600" 
                > 
                  Bestsellers 
                </Button> 
              </Link> 
            </div> 
          </div> 
        </div> 
      </section> 
      {/* Featured Books */} 
      <section className="py-12"> 
        <BookGrid books={featuredBooks} title="Featured Books" /> 
      </section> 
      {/* Categories */} 
      <section className="bg-gray-50 py-12"> 
        <div className="container mx-auto px-4"> 
          <h2 className="text-2xl font-bold mb-8 text-center"> 
            Popular Categories 
          </h2> 
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4"> 
            {['Fiction', 'Mystery', 'Science Fiction', 'Self-Help'].map( 
              (category) => ( 
                <Link 
                  key={category} 
                  to={`/catalog?category=${category}`} 
                  className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg 
transition-shadow" 
                > 
                  <h3 className="text-lg font-semibold text-gray-800"> 
                    {category} 
                  </h3> 
                  <p className="text-sm text-gray-500 mt-2"> 
                    Explore {category} 
                  </p> 
                </Link> 
              ), 
            )} 
          </div> 
        </div> 
      </section> 
      {/* Features */} 
      <section className="py-12"> 
        <div className="container mx-auto px-4"> 
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8"> 
            <div className="text-center"> 
              <div className="bg-blue-100 rounded-full p-4 w-16 h-16 flex items-center 
justify-center mx-auto mb-4"> 
                <BookOpenIcon className="h-8 w-8 text-blue-600" /> 
              </div> 
              <h3 className="text-xl font-semibold mb-2">Huge Selection</h3> 
              <p className="text-gray-600"> 
                Browse thousands of titles across all genres 
              </p> 
            </div> 
            <div className="text-center"> 
              <div className="bg-blue-100 rounded-full p-4 w-16 h-16 flex items-center 
justify-center mx-auto mb-4"> 
                <TruckIcon className="h-8 w-8 text-blue-600" /> 
              </div> 
              <h3 className="text-xl font-semibold mb-2">Fast Shipping</h3> 
              <p className="text-gray-600">Free shipping on orders over $35</p> 
            </div> 
            <div className="text-center"> 
              <div className="bg-blue-100 rounded-full p-4 w-16 h-16 flex items-center 
justify-center mx-auto mb-4"> 
                <BookmarkIcon className="h-8 w-8 text-blue-600" /> 
              </div> 
              <h3 className="text-xl font-semibold mb-2">Loyalty Rewards</h3> 
              <p className="text-gray-600">Earn points with every purchase</p> 
            </div> 
          </div> 
        </div> 
      </section> 
      {/* Newsletter */} 
      <section className="bg-gray-800 text-white py-12"> 
        <div className="container mx-auto px-4"> 
          <div className="max-w-2xl mx-auto text-center"> 
            <h2 className="text-2xl font-bold mb-4"> 
              Subscribe to Our Newsletter 
            </h2> 
            <p className="text-gray-300 mb-6"> 
              Get updates on new releases, exclusive offers, and reading 
              recommendations. 
            </p> 
            <form className="flex flex-col sm:flex-row gap-2"> 
              <input 
                type="email" 
                placeholder="Your email address" 
                className="px-4 py-2 rounded-md flex-grow text-gray-900 focus:outline-none 
focus:ring-2 focus:ring-blue-500" 
              /> 
              <Button variant="primary" type="submit"> 
                Subscribe 
              </Button> 
            </form> 
          </div> 
        </div> 
      </section> 
    </div> 
  ) 
} 
 

