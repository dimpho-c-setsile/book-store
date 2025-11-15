import React from 'react' 
import { Link } from 'react-router-dom' 
import { ShoppingBagIcon } from 'lucide-react' 
import { useCart } from '../context/CartContext' 
import { CartItem } from '../components/CartItem' 
import { Button } from '../components/Button' 
export function Cart() { 
  const { items, getCartTotal, clearCart } = useCart() 
  if (items.length === 0) { 
    return ( 
      <div className="container mx-auto px-4 py-16 text-center"> 
        <div className="max-w-md mx-auto"> 
          <ShoppingBagIcon className="h-16 w-16 mx-auto text-gray-400 mb-4" /> 
          <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2> 
          <p className="text-gray-600 mb-8"> 
            Looks like you haven't added any books to your cart yet. 
          </p> 
          <Link to="/catalog"> 
            <Button variant="primary">Browse Books</Button> 
          </Link> 
        </div> 
      </div> 
    ) 
  } 
  return ( 
    <div className="bg-white"> 
      <div className="container mx-auto px-4 py-8"> 
        <h1 className="text-3xl font-bold mb-8">Your Cart</h1> 
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8"> 
          <div className="lg:col-span-2"> 
            <div className="bg-white rounded-lg shadow-md p-6"> 
              <div className="flow-root"> 
                <ul className="divide-y divide-gray-200"> 
                  {items.map((item) => ( 
                    <li key={item.book.id} className="py-6"> 
                      <CartItem book={item.book} quantity={item.quantity} /> 
                    </li> 
                  ))} 
                </ul> 
              </div> 
              <div className="mt-6"> 
                <Button 
                  variant="outline" 
                  onClick={clearCart} 
                  className="text-red-600 border-red-600 hover:bg-red-50" 
                > 
                  Clear Cart 
                </Button> 
              </div> 
            </div> 
          </div> 
          <div> 
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24"> 
              <h2 className="text-lg font-medium mb-6">Order Summary</h2> 
              <div className="flow-root"> 
                <div className="flex justify-between mb-2"> 
                  <p className="text-gray-600">Subtotal</p> 
                  <p className="font-medium">${getCartTotal().toFixed(2)}</p> 
                </div> 
                <div className="flex justify-between mb-2"> 
                  <p className="text-gray-600">Shipping</p> 
                  <p className="font-medium"> 
                    {getCartTotal() >= 35 ? 'Free' : '$4.99'} 
                  </p> 
                </div> 
                <div className="flex justify-between mb-2"> 
                  <p className="text-gray-600">Tax</p> 
                  <p className="font-medium"> 
                    ${(getCartTotal() * 0.07).toFixed(2)} 
                  </p> 
                </div> 
                <div className="border-t border-gray-200 mt-4 pt-4"> 
                  <div className="flex justify-between"> 
                    <p className="text-lg font-medium">Total</p> 
                    <p className="text-lg font-bold"> 
                      $ 
                      {( 
                        getCartTotal() + 
                        (getCartTotal() >= 35 ? 0 : 4.99) + 
                        getCartTotal() * 0.07 
                      ).toFixed(2)} 
                    </p> 
                  </div> 
                </div> 
              </div> 
              <Button variant="primary" fullWidth className="mt-6"> 
                Proceed to Checkout 
              </Button> 
              <div className="mt-4 text-center"> 
                <Link 
                  to="/catalog" 
                  className="text-blue-600 hover:underline text-sm" 
                > 
                  Continue Shopping 
                </Link> 
              </div> 
            </div> 
          </div> 
        </div> 
      </div> 
    </div> 
  ) 
} 
