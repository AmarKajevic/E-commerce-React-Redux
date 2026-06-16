import "./ProductList.scss"
import Product from "../Product/Product"


const ProductList = ({products}: any) => {
  return (
    <div className="product-lists grid bg-whitesmoke my-3">
        {
            products.map((p: any)=> {
                let discountedPrice = (p.price) - (p.price *(p.discountPercentage /100));

                return(
                    <Product key={p.id} product = {{...p, discountedPrice}}/>
                )
            })
        }
      
    </div>
  )
}

export default ProductList
