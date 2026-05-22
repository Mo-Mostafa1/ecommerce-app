import axios from 'axios'
import React, { useState } from 'react'
import { useEffect } from 'react'
import Loader from '../Loader/Loader';




export default function Brands() {
     

   let [isBrands ,setBreands]=useState([]);
  
      async function Brand() {
        await axios.get(`https://ecommerce.routemisr.com/api/v1/brands`)
        
        .then((response)=>{
          console.log(response)
          setBreands(response.data.data)
        })
        .catch((error)=>{error})
      }

      useEffect(()=>{
      
         Brand()
      },[])


  return (

           <div className={`container`}>
          <div className='row justify-content-center col-12 '>
    

           {

            isBrands.length > 0 ? 
            isBrands.map((brandItem)=>{
                        
            return(
              <div className='brand col-lg-4 w-25 m-2 col-md-6 border gap-2 p-3 h-50 rounded-4 text-center'>
                 <img src={brandItem.image} alt="img" className='w-100' />
                 <p>{brandItem.name}</p>
              </div>

            )  } )
            :<Loader/>
              
          } 
                </div>
                </div>
    
  )
}
