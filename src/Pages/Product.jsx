import React, { useContext } from 'react';
import { useParams } from 'react-router-dom';
import Breadcrum from '../Components/Breadcrums/Breadcrum';
import { ShopContext } from '../Context/ShopContext'; // ✅ Make sure this path is correct
import ProductDisplay from '../Components/ProductDisplay/ProductDisplay';
import DescriptionBox from '../Components/DescriptionBox/DescriptionBox';
import RelatedProducts from '../Components/RelatedProducts/RelatedProducts';



const Product = (props) => {
    const { all_product } = useContext(ShopContext);
    
    const { productID } = useParams();
    const product = all_product.find((e)=> e.id === Number(productID));
    console.log("product---",product);
  return (
    <div>
     <Breadcrum product={product} category={category} name = {name}/>
     <ProductDisplay product={product}/>
     <DescriptionBox/>
     <RelatedProducts/>
    </div>
  );
};

export default Product;