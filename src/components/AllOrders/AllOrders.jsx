import React from 'react'
import { Link } from 'react-router-dom'

export default function AllOrders() {

  return (
    <div className='vh-100 w-100 d-flex justify-content-center align-items-center '>
      
<div className="card text-center d-flex justify-content-center align-items-center w-100 p-5 ">
  <div className="card-body">
     <span className='fs-1 h-50 text-primary'><i class="fa-solid fa-check"></i></span>
    <h5 className="card-t itle text-danger-emphasis">The purchase was completed successfully.</h5>

    
  </div>
  <Link to="/products" className='btn btn-dark fw-bold w-50'>Back to Home</Link></div>

    </div>
  )
}
