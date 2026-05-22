import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';





export default function CategoryS() {
 
  let[category ,setCategory]=useState([])

   async function CategorySlider() {
  await axios.get(`https://ecommerce.routemisr.com/api/v1/categories`)

  .then((response)=>{
    setCategory(response.data.data)
  })
  .catch((error)=>{error})
  
 }

  useEffect(()=>{
   
    CategorySlider() 

  },[])




  return (




    <div>
      <p className='ms-3 mt-3 text-dark fs-5 fw-bold' >Shop Popular</p>
 
      <Swiper
  spaceBetween={10}
  loop={true}
  autoplay={{
    delay: 3000,
    disableOnInteraction: false,
   }}
  modules={[Autoplay]}
  breakpoints={{
    320: { slidesPerView: 2 },
    640: { slidesPerView: 3 },
    1024: { slidesPerView: 6 },
  }}

     >

     

    {
       category.map((item)=>{
          
          return <SwiperSlide>
         
         <img src={item.image} alt="img" className='w-100 mt-3 rounded-1' style={{height: '150px', objectFit:'cover' }} />
         <p className='mt-3 text-dark-emphasis'>{item.name}</p>


        </SwiperSlide>

       

 } ) }
  
   
    </Swiper>
      
    </div>
  )
}
