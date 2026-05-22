import axios from 'axios'
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Loader from '../Loader/Loader';
import { useContext } from 'react';
import { CartContext } from '../../Context/CartContext';
import toast from 'react-hot-toast';

export default function ProductDetails() {

  let {addCartApi}=useContext(CartContext);

  async function addCart (productId){
      let response =await addCartApi(productId)
      
           if(response.data.status =='success'){

      toast.success(response.data.message)
     }
     else{
      toast.error(response.data.message)
     }
  }

    let[details,setDetails]=useState(null)
      let {id}=useParams();
      let[isLoading,setLoding]=useState(true)

      
  

   function getProductDetails(){
    
     axios.get(`https://ecommerce.routemisr.com/api/v1/products/${id}`)

    .then((response)=>{
      setDetails(response.data.data)
        setLoding(false)
       
    })

    .catch((error)=>{
      console.log(error)
        setLoding(false)
    })
  }
  
  useEffect(()=> {
    getProductDetails()
  },[id])


  return (
     !isLoading?
    <div className='container-fluid d-flex justify-content-center align-items-center flex-wrap '>

      <div className='w-25'>
        <img src={details?.imageCover} alt="img" className='w-100 my-4' />
      </div>
      <div className='w-50 ms-4'>
        <p>{details?.title}</p>
        <span className='text-primary'>{details?.category.name}</span>
        <p>{details?.description}</p>
        <div className='d-flex justify-content-between '>
          <span className='d-inline text-tertiary'>{details?.price}EGY</span>
          <span className='d-inline'> <i className="fa-solid fa-star text-warning"></i> {details?.ratingsQuantity} </span>
        </div>
        <button onClick={()=>addCart(details?.id)} className='btn w-100 bg-dark mt-3 text-white my-2'>Add to Cart</button>
      </div>
      
    </div> :<Loader/>
  )
}
