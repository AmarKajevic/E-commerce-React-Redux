import "./HomePage.scss";
import HeaderSlider from "../../components/Slider/HeaderSlider";
import { getAllCategories } from "../../store/categorySlice";
import ProductList from "../../components/ProductList/ProductList"

import { fetchAsyncProducts,getAllProducts, getAllProductsStatus } from "../../store/productSlice";
import Loader from "../../components/Loader/Loader";
import {STATUS} from '../../utils/status'
import { useEffect, useMemo } from "react";
import { useAppDispatch, useAppSelector } from "../../utils/hooks";

const Home = () => {
const dispatch = useAppDispatch()
const categories = useAppSelector(getAllCategories)

useEffect(() => {
  dispatch(fetchAsyncProducts(50))
},[])

const products = useAppSelector(getAllProducts)

const productStatus = useAppSelector(getAllProductsStatus)

const tempProducts = useMemo(() => {
  const shuffled = [...products.slice(0,10)];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}, [products]);

const catProductsOne = useMemo(() => {
  const categorySlug = (categories[0] as any)?.slug;
  if (!categorySlug) return [];
  return products.filter(p => p.category === categorySlug);
}, [products, categories[0]]);

const catProductsTwo = useMemo(() => {
  const categorySlug = (categories[1] as any)?.slug;
  if (!categorySlug) return [];
  return products.filter(p => p.category === categorySlug);
}, [products, categories[1]]);

const catProductsThree = useMemo(() => {
  const categorySlug = (categories[2] as any)?.slug;
  if (!categorySlug) return [];
  return products.filter(p => p.category === categorySlug);
}, [products, categories[2]]);




  return (
    <main>
      <div className="slider-wrapper">
        <HeaderSlider />
      </div>
      <div className= "main-content bg-whiteSmoke">
        <div className='container'>
          <div className='categories py-5'>
            <div className="categories-item">
              <div className='title-md'>
                <h3>See our Products</h3>
              </div>
              {productStatus === STATUS.LOADING ? <Loader/> :
              <ProductList products={tempProducts}/>}
            </div>
            <div className="categories-item">
            <div className="title-md">
              <h3>{(categories[0] as any)?.name}</h3>
            </div>
            {productStatus === STATUS.LOADING ? <Loader/> : 
              <ProductList products={catProductsOne}/>}
          </div>
             <div className="categories-item">
              <div className="title-md">
                <h3>{(categories[1] as any)?.name}</h3>

              </div>
              {productStatus === STATUS.LOADING ? <Loader/> : 
              <ProductList products={catProductsTwo}/>}

            </div>
             <div className="categories-item">
              <div className="title-md">
               <h3>{(categories[2] as any)?.name}</h3>

              </div>
              {productStatus === STATUS.LOADING ? <Loader/> : 
              <ProductList products={catProductsThree}/>}

            </div>
        

          </div>
        </div>

      </div>
    </main>
  )
}

export default Home
