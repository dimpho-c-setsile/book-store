import React from 'react' 
import { Link } from 'react-router-dom' 
import { ShoppingCartIcon, StarIcon } from 'lucide-react' 
import { Book } from '../data/books' 
import { useCart } from '../context/CartContext' 
interface BookCardProps { 
  book: Book 
} 
export function BookCard({ book }: BookCardProps) { 
  const { addToCart } = useCart() 
  return ( 
    <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform 
hover:scale-105 flex flex-col"> 
      <Link to={`/book/${book.id}`}> 
        <div className="h-64 overflow-hidden"> 
          <img 
            src={book.coverImage} 
            alt={book.title} 
            className="w-full h-full object-cover" 
          /> 
        </div> 
      </Link> 
      <div className="p-4 flex-grow flex flex-col"> 
        <div className="flex-grow"> 
          <div className="flex items-center mb-1"> 
            <span className="text-xs font-medium px-2 py-0.5 rounded bg-blue-100 
text-blue-800"> 
              {book.category} 
            </span> 
            <div className="flex items-center ml-auto"> 
              <StarIcon className="h-4 w-4 text-yellow-400 fill-current" /> 
              <span className="text-sm text-gray-600 ml-1">{book.rating}</span> 
            </div> 
          </div> 
          <Link to={`/book/${book.id}`} className="block"> 
            <h3 className="font-semibold text-lg mb-1 line-clamp-2 hover:text-blue-600 
transition-colors"> 
              {book.title} 
            </h3> 
          </Link> 
          <p className="text-gray-600 text-sm mb-2">by {book.author}</p> 
        </div> 
        <div className="flex items-center justify-between mt-3"> 
          <span className="text-lg font-bold">${book.price.toFixed(2)}</span> 
          <button 
            onClick={() => addToCart(book)} 
            className="flex items-center justify-center rounded-full bg-blue-600 p-2 text-white 
hover:bg-blue-700 transition-colors" 
          > 
            <ShoppingCartIcon className="h-5 w-5" /> 
          </button> 
        </div> 
      </div> 
    </div> 
  ) 
} 