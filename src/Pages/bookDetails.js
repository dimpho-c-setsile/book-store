import React from 'react' 
import { useParams, Link } from 'react-router-dom' 
import { 
  StarIcon, 
  BookOpenIcon, 
  CalendarIcon, 
  ShoppingCartIcon, 
  ArrowLeftIcon, 
} from 'lucide-react' 
import { books } from '../data/books' 
import { Button } from '../components/Button' 
import { useCart } from '../context/CartContext' 
import { BookGrid } from '../components/BookGrid' 
export function BookDetails() { 
  const { id } = useParams<{ 
    id: string 
  }>() 
  const { addToCart } = useCart() 
  const book = books.find((book) => book.id === id) 
  if (!book) { 
    return ( 
      <div className="container mx-auto px-4 py-16 text-center"> 
        <h2 className="text-2xl font-bold mb-4">Book not found</h2> 
        <Link to="/catalog" className="text-blue-600 hover:underline"> 
          Browse our catalog 
        </Link> 
      </div> 
    ) 
  } 
  // Get similar books (same category, excluding current book) 
  const similarBooks = books 
    .filter((b) => b.category === book.category && b.id !== book.id) 
    .slice(0, 4) 
  return ( 
    <div className="bg-white"> 
      <div className="container mx-auto px-4 py-8"> 
        <Link 
          to="/catalog" 
          className="inline-flex items-center text-blue-600 hover:underline mb-6" 
        > 
          <ArrowLeftIcon className="h-4 w-4 mr-1" /> Back to catalog 
        </Link> 
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12"> 
          <div className="flex justify-center"> 
            <div className="max-w-md w-full"> 
              <img 
                src={book.coverImage} 
                alt={book.title} 
                className="w-full object-cover rounded-lg shadow-lg" 
                style={{ 
                  maxHeight: '500px', 
                }} 
              /> 
            </div> 
          </div> 
          <div> 
            <div className="mb-2"> 
              <span className="text-sm font-medium px-2 py-1 rounded bg-blue-100 
text-blue-800"> 
                {book.category} 
              </span> 
            </div> 
            <h1 className="text-3xl font-bold mb-2">{book.title}</h1> 
            <p className="text-xl text-gray-600 mb-4">by {book.author}</p> 
            <div className="flex items-center mb-4"> 
              <div className="flex items-center"> 
                {[...Array(5)].map((_, i) => ( 
                  <StarIcon 
                    key={i} 
                    className={`h-5 w-5 ${i < Math.floor(book.rating) ? 'text-yellow-400 fill-current' 
: 'text-gray-300'}`} 
                  /> 
                ))} 
              </div> 
              <span className="ml-2 text-gray-600"> 
                {book.rating} ({Math.floor(Math.random() * 500) + 50} reviews) 
              </span> 
            </div> 
            <div className="text-3xl font-bold mb-6"> 
              ${book.price.toFixed(2)} 
            </div> 
            <div className="mb-6"> 
              <Button 
                variant="primary" 
                size="lg" 
                onClick={() => addToCart(book)} 
                className="w-full sm:w-auto" 
              > 
                <ShoppingCartIcon className="h-5 w-5 mr-2" /> Add to Cart 
              </Button> 
            </div> 
            <div className="border-t border-gray-200 pt-6"> 
              <h3 className="font-semibold text-lg mb-3">Description</h3> 
              <p className="text-gray-600 mb-6">{book.description}</p> 
              <div className="grid grid-cols-2 gap-4"> 
                <div className="flex items-start"> 
                  <BookOpenIcon className="h-5 w-5 text-gray-500 mt-0.5 mr-2" /> 
                  <div> 
                    <p className="text-sm text-gray-500">Pages</p> 
                    <p className="font-medium">{book.pages}</p> 
                  </div> 
                </div> 
                <div className="flex items-start"> 
                  <CalendarIcon className="h-5 w-5 text-gray-500 mt-0.5 mr-2" /> 
                  <div> 
                    <p className="text-sm text-gray-500">Published</p> 
                    <p className="font-medium"> 
                      {new Date(book.publicationDate).toLocaleDateString( 
                        'en-US', 
                        { 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric', 
                        }, 
                      )} 
                    </p> 
                  </div> 
                </div> 
              </div> 
            </div> 
          </div> 
        </div> 
        {similarBooks.length > 0 && ( 
          <div className="mt-12"> 
            <h2 className="text-2xl font-bold mb-6">You might also like</h2> 
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"> 
              {similarBooks.map((book) => ( 
                <Link to={`/book/${book.id}`} key={book.id} className="group"> 
                  <div className="bg-white rounded-lg shadow-md overflow-hidden 
transition-transform group-hover:scale-105"> 
                    <div className="h-64 overflow-hidden"> 
                      <img 
                        src={book.coverImage} 
                        alt={book.title} 
                        className="w-full h-full object-cover" 
                      /> 
                    </div> 
                    <div className="p-4"> 
                      <h3 className="font-semibold group-hover:text-blue-600 transition-colors"> 
                        {book.title} 
                      </h3> 
                      <p className="text-gray-600 text-sm">by {book.author}</p> 
                    </div> 
                  </div> 
                </Link> 
              ))} 
            </div> 
          </div> 
        )} 
      </div> 
    </div> 
  ) 
} 