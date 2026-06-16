import React, { useEffect } from 'react'
import "./CategoryProduct.scss"
import { useAppDispatch, useAppSelector } from '../../utils/hooks'
import { useParams } from 'react-router-dom'
import { fetchAsyncProductsOfCategory, getAllProductsByCategory, getCategoryProductsStatus } from '../../store/categorySlice'
import Loader from '../../components/Loader/Loader'
import ProductList from '../../components/ProductList/ProductList'
import { STATUS } from '../../utils/status'


const CategoryProduct = () => {
  const dispatch = useAppDispatch()
  const{category} = useParams()
  const categoryProducts = useAppSelector(getAllProductsByCategory)
  const categoryProductsStatus = useAppSelector(getCategoryProductsStatus)
  console.log(categoryProducts)


  useEffect(() => {
    dispatch(fetchAsyncProductsOfCategory(category!))
  }, [dispatch, category])
  return (
   <div className='cat-products py-5 bg-whitesmoke'>
      <div className='container'>
        <div className='cat-products-content'>
          <div className='title-md'>
            <h3>See our <span className='text-capitalize'>{category?.replace("-", " ")}</span></h3>
          </div>

          {
            categoryProductsStatus === STATUS.LOADING ? <Loader /> : <ProductList products = {categoryProducts} />
          }
        </div>
      </div>
    </div>
  )
}

export default CategoryProduct
