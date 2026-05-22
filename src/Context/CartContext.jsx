import axios from "axios";
import { createContext, useState } from "react";




let headers =
 { token: localStorage.getItem('userToken') }

 export let CartContext=createContext();
  

 
 export default function CartContextProvider(props){
   let [cartNumber ,setCartNumber]=useState(0)

   
   
    function addCartApi(productId){
     
    return axios.post('https://ecommerce.routemisr.com/api/v1/cart',

      {productId : productId }, //body
      {headers : headers },    //headers

    )
        .then ((response)=> {
      setCartNumber(response.data.numOfCartItems)
      return response
    })
    .catch((error)=>error)
   }

      // git product

       
    function gitCartApi(){
     
    return axios.get('https://ecommerce.routemisr.com/api/v1/cart',

      
      {headers : headers },    //headers

    )
    .then ((response)=> {
      setCartNumber(response.data.numOfCartItems)
      return response
    })
    .catch((error)=>error)
   }



    function deletProductCart(productId){

      return axios.delete(`https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
        
         {headers : headers }
      )
         .then ((response)=> {
      setCartNumber(response.data.numOfCartItems)
      return response
    })

    }

    function upDateCart(id,count){

      return axios.put(`https://ecommerce.routemisr.com/api/v1/cart/${id}`,
      
        {count : count},
        {headers : headers } 

      )
    }

  return <CartContext.Provider value={ {addCartApi , gitCartApi , deletProductCart ,upDateCart ,cartNumber } } >
    
    {props.children}

   </CartContext.Provider>
 }


