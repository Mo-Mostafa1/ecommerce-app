import axios from 'axios'
import React , { useContext, useState } from 'react'
import { useFormik } from 'formik'
import { NavLink, useNavigate } from 'react-router-dom'
import * as Yup from 'yup';
import { UserContext } from './../../Context/userContext';
import styles from './Register.module.css'

 
export default function Register() {

   let[isError,setError]=useState('')
  let{setLogin}=useContext(UserContext)

  let navigate=useNavigate();


    async function handleRegister(fromData){

     await axios.post('https://ecommerce.routemisr.com/api/v1/auth/signup',fromData)

      .then((response)=>{console.log('response',response.data)

        if(response.data.message  ==='success'){

         setLogin(response.data.token)
         localStorage.setItem('userToken',response.data.token)
          navigate('/login')
        
      }

      })
      

      .catch((error)=>{(error)
        setError(error.response.data.message )})

      
    }


    let valdationX =Yup.object({
                 name: Yup.string().required('name is required').min(3,'length is 3').max(10,' length is 10'),
                 email:Yup.string().required('email is required').email('enter valid email'),
                 password: Yup.string().required('password is required').matches(/^[A-Za-z][A-Za-z0-9]{7,12}$/,'password min 8'),
                 rePassword:Yup.string().required('rePassword is required').oneOf([Yup.ref('password')]),
                 phone:Yup.string().required('phone is required').matches(/^01[0125][0-9]{8}$/,'enter valid phone'),

})



let Formik=useFormik({

initialValues:{
  name: ' ',
  email:' ',
  password:' ',
  rePassword:' ',
  phone:' ',
},
   validationSchema:valdationX,
 onSubmit:handleRegister
})










  return (
    <>
      

<section className={` py-3 py-md-5 ${styles.register}`}>
  <div className="container">
    <div className="row justify-content-around">
      <div className="col-12 col-sm-10 col-md-9 col-lg-8 col-xl-5 col-xxl-4 ">
        <div className={`card border border-light-subtle bg-dark rounded-4 shadow-lg ${styles.card}`}>
          <div className="card-body p-3 p-md-4  p-xl-5">
            <h2 className="fs-6 fw-normal text-center text-secondary mb-4 fs-4 fw-bold">Register</h2>
   {
    isError ?(
      <div className='rounded-3 text-danger mb-4 p3 text-center'>{isError}</div>
    )
    :null
   }
            <form onSubmit={Formik.handleSubmit}  >
              <div className="row gy-2 overflow-hidden">
                <div className="col-12">
                  <div className="form-floating mb-3">
                    <input type="text" className={`form-control text-center ${Formik.touched.name && Formik.errors.name ? 'is-invalid' :null}`}  name="name" onChange={Formik.handleChange} onBlur={Formik.handleBlur} id="Name" placeholder="Name" required />
                    <label htmlFor="firstName" className="form-label">Name</label>
                    {
                      Formik.touched.name && Formik.errors.name ? (
                             <div className='text-danger'>{Formik.errors.name}</div>
                      
                      )
                      :
                      null

                    }
                  </div>
                </div>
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
                <div className="col-6">
                  <div className="form-floating mb-3">
                    <input type="password" className={`form-control text-center ${Formik.touched.password && Formik.errors.password ? 'is-invalid' :null}`} name="password"  onChange={Formik.handleChange} onBlur={Formik.handleBlur} id="password" placeholder="Password" required />
                    <label htmlFor="password" className="form-label">Password</label>
                    {
                      Formik.touched.password && Formik.errors.password ? (
                        <div className='text-danger'>{Formik.errors.password}</div>
                      )
                      :null
                    }
                  </div>
                </div>
                <div className="col-6">
                  <div className="form-floating mb-3">
                    <input type="password" className={`form-control text-center ${Formik.touched.rePassword && Formik.errors.rePassword ? 'is-invalid' :null}`} name="rePassword"  onChange={Formik.handleChange} onBlur={Formik.handleBlur} initialValues id="rePassword" placeholder="rePassword" required />
                    <label htmlFor="repassword" className="form-label">Re-Password</label>
                    {
                      Formik.touched.rePassword && Formik.errors.rePassword ?(
                        <div className='text-danger'>{Formik.errors.rePassword}</div>
                      )
                      :
                      null
                    }
                     </div>
                  </div>
                <div className="col-12">
                  <div className="form-floating mb-3">
                    <input type="tel" className={`form-control text-center ${Formik.touched.phone && Formik.errors.phone ? 'is-invalid' :null}`} name="phone"  onChange={Formik.handleChange} onBlur={Formik.handleBlur} id="phone" placeholder="Phone" required />
                    <label htmlFor="tel" className="form-label">Phone</label>
                                        {
                      Formik.touched.phone && Formik.errors.phone ?(
                        <div className='text-danger'>{Formik.errors.phone}</div>
                      )
                      :null
                    }
                  </div>
                </div>
                <div className="col-12">
                  <div className="d-grid my-3">
                    <button className="btn btn-light fw-bold" type="submit">Sign up</button>
                  </div>
                </div>
                <div className="col-12">
                  <p className="m-0 text-secondary text-center">Already have an account? <NavLink to={'/Login'} className=" text-success text-decoration-none fw-bold">Sign in</NavLink></p>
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
