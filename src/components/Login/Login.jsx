import axios from 'axios'
import React , { useState,useContext } from 'react'
import { useFormik } from 'formik'
import { NavLink, useNavigate } from 'react-router-dom'
import * as Yup from 'yup';
import { UserContext } from '../../Context/userContext';
import styles from './Login.module.css'




 
export default function Login() {

   let[isError,setError]=useState('')
   let {setLogin}=useContext(UserContext)


  let navigate=useNavigate();


    async function handleLogin(fromData){

     await axios.post('https://ecommerce.routemisr.com/api/v1/auth/signin',fromData)

      .then((response)=>{console.log('response',response.data)

        if(response.data.message ==='success'){
          setLogin(response.data.token)
          localStorage.setItem('userToken',response.data.token)
          navigate('/products')
        
      }

      })
      

      .catch((error)=>{(error)
        setError(error.response.data.message)
      
      })
      
    }


    let valdationX =Yup.object({
                 email:Yup.string().required('email is required').email('enter valid email'),
                 password: Yup.string().required('password is required').matches(/^[A-Za-z][A-Za-z0-9]{7,12}$/,'password min 8'),


})



let Formik=useFormik({

initialValues:{
  email:' ',
  password:' ',

},
   validationSchema:valdationX,
 onSubmit:handleLogin
})










  return (
    <>
      

<section className={`py-3 py-md-5 ${styles.login}`}>
  <div className="container">
    <div className="row justify-content-center">
      <div className="col-12 col-sm-10 col-md-8 col-lg-6 col-xl-5 col-xxl-4">
        <div className="card border border-light-subtle rounded-3 shadow-sm">
          <div className="card-body p-3 p-md-4 p-xl-5 bg-dark rounded-4">
            <h2 className="fs-6 fw-normal text-center text-secondary mb-4 fs-3 fw-bold">Login</h2>
   {
    isError ?(
      <div className='rounded-3 text-danger mb-4 p3 text-center'>{isError}</div>
    )
    :null
   }
            <form onSubmit={Formik.handleSubmit}>
              <div className="row gy-2 overflow-hidden ">

                <div className="col-12">
                  <div className="form-floating mb-3">
                    <input type="email" className={`form-control text-center ${Formik.touched.email && Formik.errors.email ? 'is-invalid' :null}`} name="email"  onChange={Formik.handleChange} onBlur={Formik.handleBlur} id="lastName" placeholder="name@example.com" required />
                    <label htmlFor="lastName" className="form-label">Email</label>
                    {
                      Formik.touched.email && Formik.errors.email ?(
                        <div className='text-danger'>{Formik.errors.email}</div>
                      )
                       :
                        null
                    }
                  </div>
                </div>
                <div className="co-12">
                  <div className="form-floating mb-3">
                    <input type="password" className={`form-control text-center px-5 ${Formik.touched.password && Formik.errors.password ? 'is-invalid' :null}`} name="password"  onChange={Formik.handleChange} onBlur={Formik.handleBlur} id="password" placeholder="Password" required />
                    <label htmlFor="password" className="form-label">Password</label>
                    {
                      Formik.touched.password && Formik.errors.password ? (
                        <div className='text-danger'>{Formik.errors.password}</div>
                      )
                      :null
                    }
                  </div>
                </div>

                <div className="col-12">
                  <div className="d-grid my-3">
                    <button className="btn bg-dark-subtle fw-bold" type="submit">Sign in</button>
                  </div>
                </div>
                <div className="col-12">
                  <p className="m-0 text-secondary text-center">create a new account <NavLink to={'/register'} className=" link-success fw-bold text-decoration-none">Sign Up</NavLink></p>
                </div>
              </div>
              
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

      
    </>
  )
}
