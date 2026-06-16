import { useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../utils/hooks";
import "./Search.scss"
import { useEffect } from "react";
import { clearSearch, fetchAsyncSearchProduct, getSearchProducts, getSearchProductsStatus } from "../../store/searchSlice";
import { STATUS } from "../../utils/status";
import Loader from "../../components/Loader/Loader";
import ProductList from "../../components/ProductList/ProductList";


const Search= () => {
  const dispatch = useAppDispatch();
  const {searchTerm } = useParams();
  const searchProducts = useAppSelector(getSearchProducts);
  const searchProductsStatus = useAppSelector(getSearchProductsStatus);

  useEffect(() => {
    if (searchTerm) {
      dispatch(clearSearch());
      dispatch(fetchAsyncSearchProduct(searchTerm));
    }
  }, [searchTerm]);

  if(searchProducts.length === 0){
    return (
      <div className='container' style = {{
        minHeight: "70vh"
      }}>
        <div className='fw-5 text-danger py-5'>
          <h3>No Products found.</h3>
        </div>
      </div>
    )
  }

  return (
    <main>
      <div className='search-content bg-whitesmoke'>
        <div className='container'>
          <div className='py-5'>
            <div className='title-md'>
              <h3>Search results:</h3>
            </div>
            <br />
            {
              searchProductsStatus === STATUS.LOADING ? <Loader /> : <ProductList products = {searchProducts} />
            }
          </div>
        </div>
      </div>
    </main>
  )
}

export default Search
