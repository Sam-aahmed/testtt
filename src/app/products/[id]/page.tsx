import React from 'react'
import { getProductsDetails } from '@/app/actions/products.action'



export default async function ProductDetailsPage({params}: {params : {id:string}} ) {
    const {id} = await params
   // const {data : productDetail} = await getProductsDetails(id)
   const result = await getProductsDetails(id);
  const ProductDetails = result?.data || []
  return ( 
        <div className="container mx-auto">
            <ProductDetails productDetail={productDetail}/>
        </div>
    
  )
}

// import React from 'react'
// import { getProductsDetails } from '@/app/actions/products.action'
// import ProductDetails from '@/components/product-comp/ProductDetails'
import { ProductDetails } from '@/app/types/productDetails.model';

// export default async function ProductDetailsPage({params}: {params : {id:string}} ) {
//     const {id} =  params
//     const response = await getProductsDetails(id)
//     const productDetails = response?.data ?? null

//     return ( 
//         <div className="container mx-auto">
//             <ProductDetails productDetails={productDetails}/>
//         </div>
//     )
// }