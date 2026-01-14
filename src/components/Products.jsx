import React, { useEffect, useState } from 'react'
import axiosInstance from '../api/axiosInstance';
import Cards from '../components/Cards';

const Products = () => {
const [products,setProducts]= useState([])
const api = products;
    useEffect(()=>{

       axiosInstance.get(api).then((response)=>{
        console.log("Data fetched",response);
        setProducts(response.data)
       }).catch((err)=>{
        console.log("Error aya hai ",err);
       })
    },[])
  return (
    <div className="products">
        <ul>
            {
                products.map(product =>(
                    <Cards/>
                ))
            }
        </ul>
    </div>
  )
}

export default Products