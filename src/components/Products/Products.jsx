import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Loader from '../Loader/Loader'
import { Link } from 'react-router-dom'
import { useContext } from 'react'
import { CartContext } from '../../Context/CartContext'
import toast from 'react-hot-toast'
import CategorySlider from '../CategorySlider/CategorySlider'
import styles from './Products.module.css'


export default function Products() {
  
                                            
  let {addCartApi}=useContext(CartContext);

  async function addCart(productId){

    let response = await addCartApi(productId)
     
     if(response.data.status ==='success'){

      toast.success(response.data.message)
     }
     else{
      toast.error(response.data.message)
     }

  }

  let [isProducts,setProductes]=useState([])
  let [isLoading,setLoding]=useState(true) 
  async function productsApi() {

    await axios.get('https://ecommerce.routemisr.com/api/v1/products')

    
    .then((response)=>{response.data.data,
      setProductes(response.data.data)
      setLoding(false)
    
    })
.catch((error)=>{
  console.log(error)
  setLoding(false)
})
    
  }
   useEffect(()=>{
    productsApi()
   },[])



  return (
      <div >
  
       <CategorySlider/>



         <div className=' container d-flex justify-content-center flex-wrap p-2 '> 
         
         {
         !isLoading?
          isProducts.map((productsInfo)=>{

          return (
           
                <div className=' row col-12 col-lg-3 col-md-5 col-sm-7  m-2 gap-2 px-3 py-2 border rounded-4 style1 brand' key={productsInfo._id}>
             
                <Link className='text-decoration-none' to={`/productDetails/${productsInfo._id}`}>
              <img src={productsInfo.imageCover} alt="img" height={300} className='w-100' />
              <span className='text-dark d-block fw-bold'>{productsInfo.category.name}</span>
              <p className='text-success'>{productsInfo.title.split(' ').slice(0,3).join(' ')}</p>
                     <div className='d-flex justify-content-between text-dark'>
                <span>{productsInfo.price}EGY</span>
              <span><i className="fa-solid fa-star text-warning"></i>{productsInfo.ratingsQuantity}</span>
              
                    </div>
                     </Link>
                    <button onClick={()=>addCart(productsInfo?.id)} className={`btn bg-dark w-100 text-white  rounded-4- fw-bold`}>Add to Cart <i class="fa-solid fa-cart-shopping"></i></button>
            
            </div>
            
          )
          }) :<Loader/>

        }

        </div>
      </div>


  )
}
