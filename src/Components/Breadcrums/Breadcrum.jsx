import React from 'react';
import './Breadcrum.css';
import arrow_icon from '../../Assets/breadcrum_arrow.png';

const Breadcrum = (props) => {
    console.log("Props ----->",props)
  const category = props.product?.category || 'DefaultCategory';
  const name = props.product?.name || 'DefaultName';

  return (
    <div className='breadcrum'>
      HOME <img src={arrow_icon} alt="arrow" /> SHOP <img src={arrow_icon} alt="arrow" /> {category} <img src={arrow_icon} alt="arrow" /> {name}
    </div>
  );
};

export default Breadcrum;
