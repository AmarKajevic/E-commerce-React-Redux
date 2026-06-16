import "./Navbar.scss";
import { Link } from "react-router-dom";
import {setSidebarOn} from "../../store/SidebarSlice";
import {useSelector, useDispatch} from "react-redux";
import {getAllCategories} from "../../store/categorySlice";
import { useAppDispatch, useAppSelector } from "../../utils/hooks";
import { getAllCarts, getCartItemsCount, getCartTotal } from "../../store/cartSlice";
import { useEffect, useState } from "react";
import CartModal from "../CartModal/CartModal";


const Navbar = () => {

  const dispatch = useAppDispatch();
  const categories = useAppSelector(getAllCategories);
  const carts = useAppSelector(getAllCarts)
  const itemsCount = useAppSelector(getCartItemsCount)
  const [searchTerm, setSearchTerm] = useState('')

  const handleSearchTerm = (e: any) => {
    e.preventDefault();
    setSearchTerm(e.target.value)
  }


  useEffect(() => {
    dispatch(getCartTotal())
  },[carts])


  return (
    <nav className="navbar">
      <div className="navbar-cnt flex align-center">
        <div className="brand-and-toggler flex align-center"> 
          <button type="button" className="sidebar-show-btn text-white" onClick={() => dispatch(setSidebarOn())}>
            <i className="fas fa-bars"></i>

            </button>
            <Link to="/" className="navbar-brand flex align-center">
              <span className="mavbar-brand-ico">
                <i className="fa-solid fa-bag-shopping"></i>
              </span>
              <span className="navbar-brand-txt mx-2 ">
                <span className="fw-7">Shop</span>Up.
              </span>
            </Link>
        </div>
        <div className='navbar-collapse w-100'>
          <div className='navbar-search bg-white'>
            <div className='flex align-center'>
              <input type="text" placeholder="Search your preffered items here..." onChange={(e) => handleSearchTerm(e)} className="form-control fs-14"/>
              <Link to={`search/${searchTerm}`} className="text-white search-btn flex align-center justify-center">
                <i className="fa-solid fa-magnifying-glass"></i>
              </Link>
            </div>
          </div>
          <ul className="navbar-nav flex align-center fs-12 fw-4 font-manrope">
           {categories.slice(0,8).map((category: any, idx: number) => (
            <li className="nav-item not-wrap " key={idx}>
             <Link to={`category/${category.slug}`} className="nav-link text-capitalize">{category.name}</Link>
            </li>
           ))}

          </ul>
        </div>
        <div className='navbar-cart flex align-center'>
          <Link to="/cart" className="cart-btn ">
            <i className="fa-solid fa-shopping-cart"></i>
            <div className="cart-items-value">{itemsCount}</div>
            <CartModal carts = {carts}/>
          </Link>
        </div>

      </div>
    </nav>
  )
}

export default Navbar
