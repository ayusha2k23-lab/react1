import React, { useState } from "react";
import "./Product.css";

function Product() {
  const [stores, setStores] = useState([])

  const handle = async () => {
    const res = await fetch("https://fakestoreapi.com/products/13")
    const dat = await res.json()

    setStores([dat])
  }

  return (
   
    <div class="full">
      <button onClick={handle}>Call API</button>
      <br></br>

      {stores.map((da) => (
        <div class="body">
        <div class="div">
          <div class="image">
          <img  src={da.image} alt={da.title} height="200" width="200" />
          <h4 class="sale">HOT SALE</h4>
          </div>
          <h4>{da.title}</h4>
          <h5 class="descrip">{da.description}</h5>
          <h3 class="cate">{da.category}</h3>
          <h3 class="rate">${da.price}</h3>
          <button className="butn">ADD TO CART </button>
          <div class="rating">
          <h3 >Rating:  {da.rating.rate}</h3>
          <h3 class="count">{da.rating.count} Reviews</h3></div>
        </div>
        </div>
        
        
        
      ))}
    </div>
    
  )
}

export default Product