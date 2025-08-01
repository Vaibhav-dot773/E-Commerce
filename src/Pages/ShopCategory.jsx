 import React, { useContext } from 'react';
import './CSS/ShopCategory.css'
import { ShopContext } from '../Context/ShopContext';

// import all_product from '../Assets/all_product.js'; 
import dropdown_icon from '../Assets/dropdown_icon.png';
import Item from '../Components/Item/Item';

const ShopCategory = (props) => {
  const {all_product} = useContext (ShopContext);
  return (
    <div className="Shop-Category">
      <img className= 'ShopCategory-banner' src ={props.banner} alt="" />
      <div className="ShopCategory-indexSort">
        <p>
          <span>Showing 1-12</span> out of 36 products
        </p>
        <div className="shopCategory-sort">
          Sort by <img src={dropdown_icon} alt="" />
          </div>
        </div>
      <div className="ShopCategory-product">
        {all_product.map((item,i) => {
          if (props.Category===item.category){
            return <Item key={i}
            id={item.id}
            name={item.name}
            image={item.image}
            new_price={item.new_price}
            old_price={item.old_price}
            /> 
          }else{
            return null;
          }
          
})}
        </div>
      <div className="ShopCategory-loadmore">
        Explore More
        </div>
        </div>
  )
}
          

export default ShopCategory