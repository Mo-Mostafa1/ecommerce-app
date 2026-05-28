import React from 'react'
import {  NavLink, useNavigate } from 'react-router-dom'
import { useContext } from 'react';
import { UserContext } from '../../Context/userContext';
import { CartContext } from '../../Context/CartContext';
import styles from './Navbar.module.css'






export default function Navbar() { 

   let navigate=useNavigate();
  let{isLogin }=useContext(UserContext)
   let {cartNumber}=useContext(CartContext)

    function logOut(){
      localStorage.removeItem('userToken');
      isLogin(null);
      navigate('/login')
      
    }

  return (
    <>



      <nav className={`navbar navbar-expand-lg p-2 ${styles.navbar} `}>
          <div className="container-fluid">
               <span className='ms-4 fs-5 fw-bold'>E-Commerce</span>
                <button
                    className="navbar-toggler bg-white text-end"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarSupportedContent"
                    aria-controls="navbarSupportedContent"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon "></span>
                </button>

          
            <div className="collapse navbar-collapse bg-dark-subtle ps-2 rounded-2" id="navbarSupportedContent">
             
                              {
                                isLogin? (
                                  <ul className="navbar-nav ms-auto" >

                     <li className="nav-item position-relative pe-3 fw-bold"> < NavLink to={'/cart'} className='nav-link' > Cart <i class="fa-solid fa-cart-shopping"></i><span className="badge rounded-pill text-bg-dark position-absolute top-0 translate-middle-badge ">{cartNumber}</span> </NavLink> </li>

                    <li className="nav-item pe-3 fw-bold"> <NavLink to={'/products'} className="nav-link " >Products</NavLink> </li>

                    <li className="nav-item pe-2 fw-bold"> <NavLink to={'/brands'} className="nav-link " >Brands</NavLink> </li>
                    </ul>
              ): null
            }
             
              
              </div>
         <div className="collapse navbar-collapse bg-dark-subtle ps-2 rounded-2" id="navbarSupportedContent">
     <ul className="navbar-nav ms-auto me-3 mb-lg-0">
        {
          !isLogin? 
          <>
                  <li className="nav-item">  <NavLink to={'/login'} className="nav-link active text-dark fw-bold" aria-current="page" >login <i class="fa-solid fa-right-to-bracket fa-flip-horizontal"></i></NavLink> </li>

                 <li className="nav-item">  < NavLink to={'/register'} className="nav-link text-dark fw-bold" >register</NavLink> </li>
          </>
             :  <li className="nav-item"> <NavLink  className={`btn btn-outline-dark rounded-5  text-white  ${styles.btn}`} onClick={()=>{logOut()}} >logout <i class="fa-solid fa-arrow-right-from-bracket"></i></NavLink> </li>
        }

 
      </ul>

    </div>
  </div>
</nav>

      
    </>
  )
}
