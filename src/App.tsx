import React from 'react'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
//pages
import {Home,ProductSingle,Cart,CategoryProdcut,Search} from './pages/index';
//components

import Sidebar from './components/Sidebar/Sidebar';
import Footer from './components/Footer/Footer';
import Header from './components/Header/Header';
import Navbar from './components/NavBar/Navbar';
import store from './store/store';
import { Provider } from 'react-redux';


const App = () => {
  return (
    <div className='app'>
      <Provider store={store}>
      <BrowserRouter>
      <Header/>
      <Sidebar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/product/:id' element={<ProductSingle/>}/>
        <Route path='/category/:category' element={<CategoryProdcut/>}/>
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/search/:searchTerm' element={<Search/>}/>
      </Routes>
      <Footer/>
      </BrowserRouter>
      </Provider>
      
    </div>
  )
}

export default App
