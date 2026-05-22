import React, { useEffect, useState } from 'react'
import { useContext } from 'react'
import { CartContext } from '../../Context/CartContext';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';




export default function Cart() {


 let [cartProduct , setCartProduct]=useState(null);
 let {gitCartApi , deletProductCart ,upDateCart }=useContext(CartContext);
 let[cartId,setCartId]=useState(null)




 async function gitCart() {
 let response= await gitCartApi()
 console.log(response)
 setCartProduct(response.data.data)
 setCartId(response.data.cartId)
  
 }


 async function deleteProduct(id){
  let response =await deletProductCart(id)
   setCartProduct(response.data.data)
    setCartId(response.data.cartId)
          if(response.data.status ==='success'){

      toast.success(response.data.message)
     }
     else{
      toast.error(response.data.message)
     }

 }
 async function updateCartProduct(id,count) {
  let response =await upDateCart(id,count)


  
   setCartProduct(response.data.data)
    setCartId(response.data.cartId)
 }


useEffect(()=>{
  gitCart()

},[])


  return (
    <>
 

    {
      cartProduct ?.products ?.length > 0 ?
      
      <>
      <div className="cart-wrapper">
  <div className="container">
    <div className="row g-4">

      {/* Cart Items Section */}
      <div className="col-lg-8">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h4 className="mb-0">Shopping Cart</h4>
          <span className="text-muted">items </span>
        </div>
        {/* Product Cards */}



       {
        cartProduct?.products?.map((item)=>{

            return  <div className="d-flex flex-column gap-3">
      
          <div className="product-card p-3 m-3 shadow-sm">
            <div className="row align-items-center">
              {/* img */}
              <div className="col-md-2">
                <img src={item?.product?.imageCover} alt="Product" className="product-image" />
              </div>
               {/* title */}
              <div className="col-md-4">
                <h6 className="mb-1">{item?.product?.title}</h6>
                
                
              </div>
              {/* count */}
              <div className="col-md-3">
                <div className="d-flex align-items-center gap-2">
                  <button onClick={(()=>{updateCartProduct(item?.product?.id , item?.count -1)})} className="quantity-btn"  disabled={item?.count <= 1} >-</button>
                  <input type="number" className="quantity-input" value={item?.count} min={1} readOnly  />
                  <button onClick={(()=>{updateCartProduct(item?.product?.id , item?.count + 1)})} className="quantity-btn" >+</button>
                </div>
              </div>
              {/* price */}
              <div className="col-md-2">
                <span className="fw-bold">{item?.price}</span>
              </div>
              <div className="col-md-1">
                <Link href="#" onClick={(()=>{deleteProduct(item?.product.id) })}><i className="fa-solid fa-trash text-danger"></i></Link>
              </div>
            </div>
          </div>
        </div>
        })
       }


      </div>





      {/* Summary Section */}
      <div className="col-lg-4">
        <div className="summary-card p-4 shadow-sm">
          <h5 className="mb-4">Order Summary</h5>
          <div className="d-flex justify-content-between mb-3">
            <span className="text-muted">Discount</span>
            <span className="text-success">-$26.00</span>
          </div>
          <div className="d-flex justify-content-between mb-3">
            <span className="text-muted">Date</span>
            <span>{cartProduct.updatedAt}</span>
          </div>
          <hr />
          <div className="d-flex justify-content-between mb-4">
            <span className="fw-bold">Total</span>
            <span className="fw-bold"> {cartProduct.totalCartPrice}$</span>
          </div>
          <Link to={`/chackout/${cartId}`}> 
                    <button className="btn btn-dark btn-checkout-btn w-100 mb-3">
            Proceed to Checkout
          </button>
          </Link>


          <div className="d-flex justify-content-center gap-2">
            <i className="bi bi-shield-check text-success" />
            <small className="text-muted">Secure checkout</small>
          </div> 
        </div>
      </div>
    </div>
  </div> 
 
      </div> 

      </>
    :
    <div className="vh-100 d-flex justify-content-center align-items-center">
      <h1 className='text-center fw-bolder fst-italic fs-1 '>no product</h1>
    </div>
    }


    </>
  )
}
