import React from 'react' 
import { Link } from 'react-router-dom' 
import { MinusIcon, PlusIcon, TrashIcon } from 'lucide-react' 
import { Book } from '../data/books' 
import { useCart } from '../context/CartContext' 
interface CartItemProps { 
  book: Book 
  quantity: number 
} 
export function CartItem({ book, quantity }: CartItemProps) { 
  const { updateQuantity, removeFromCart } = useCart() 
  return ( 
    <div className="flex items-center py-5 border-b"> 
      <div className="h-24 w-20 flex-shrink-0 overflow-hidden rounded-md"> 
        <Link to={`/book/${book.id}`}> 
          <img 
            src={book.coverImage} 
            alt={book.title} 
            className="h-full w-full object-cover" 
          /> 
        </Link> 
      </div> 
      <div className="ml-4 flex flex-1 flex-col"> 
        <div> 
          <div className="flex justify-between"> 
            <Link to={`/book/${book.id}`}> 
              <h3 className="text-base font-medium text-gray-900 hover:text-blue-600"> 
                {book.title} 
              </h3> 
            </Link> 
            <p className="ml-4 text-base font-medium text-gray-900"> 
              ${book.price.toFixed(2)} 
            </p> 
          </div> 
          <p className="mt-1 text-sm text-gray-500">by {book.author}</p> 
        </div> 
        <div className="flex flex-1 items-end justify-between mt-2"> 
          <div className="flex items-center border rounded"> 
            <button 
              onClick={() => updateQuantity(book.id, quantity - 1)} 
              className="px-2 py-1 text-gray-600 hover:text-blue-600" 
            > 
              <MinusIcon className="h-4 w-4" /> 
            </button> 
            <span className="px-3 py-1 text-gray-800">{quantity}</span> 
            <button 
              onClick={() => updateQuantity(book.id, quantity + 1)} 
              className="px-2 py-1 text-gray-600 hover:text-blue-600" 
            > 
              <PlusIcon className="h-4 w-4" /> 
            </button> 
          </div> 
          <button 
            onClick={() => removeFromCart(book.id)} 
            className="text-sm font-medium text-red-500 hover:text-red-700 flex items-center" 
          > 
            <TrashIcon className="h-4 w-4 mr-1" /> Remove 
          </button> 
        </div> 
      </div> 
    </div> 
  ) 
} 
