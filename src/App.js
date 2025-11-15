import React from 'react' 
import { BrowserRouter, Routes, Route } from 'react-router-dom' 
import App  from './App' 
import  Home  from './pages/home' 
import  BookDetails from './ages/bookDetails' 
import Cart  from './Pages/Cart' 
import  Catalog  from './Pages/catalog' 
export function AppRouter() { 
  return ( 
    <BrowserRouter> 
      <Routes> 
        <Route path="/" element={<App />}> 
          <Route index element={<Home />} /> 
          <Route path="book/:id" element={<BookDetails />} /> 
          <Route path="cart" element={<Cart />} /> 
          <Route path="catalog" element={<Catalog />} /> 
        </Route> 
      </Routes> 
    </BrowserRouter> 
  ) 
}
