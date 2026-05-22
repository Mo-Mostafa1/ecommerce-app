import axios from 'axios'
import { useFormik } from 'formik'
import { NavLink, useParams,  } from 'react-router-dom'
import styles from './ChackOut.module.css'









 
export default function ChackOut() {
  

  let{cartId}=useParams();

 let headers= {
  token :localStorage.getItem('userToken')
 }

  


    async function handleChackOut(fromData){
      await axios.post(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}`,
        {"shippingAddress" : fromData},
        
        {
          
          headers : headers ,
          params : {url:'http://localhost:5173'}
          
        }
      )
      
     
       .then((response)=>{console.log('response',response)

        location.href=response.data.session.url ;
       })

       .catch((error)=>{error})
     


      


    }






let Formik=useFormik({

initialValues:{
  details:' ',
  phone:'' ,
  city:' ',

},
  
 onSubmit:handleChackOut
})










  return (
    <>
      

<section className={`py-3 py-md-5 ${styles.pay}`}>
  <div className="container">
    <div className="row justify-content-center">
      <div className="col-12 col-sm-10 col-md-8 col-lg-6 col-xl-5 col-xxl-4">
        <div className="card border border-light-subtle rounded-5 shadow-lg bg-dark">
          <div className="card-body p-3 p-md-4 p-xl-5">
            <h2 className="fs-6 fw-normal text-center text-white mb-4 fw-bold fs-3">Buy Now <i class="fa-solid fa-bag-shopping"></i></h2>

            <form onSubmit={Formik.handleSubmit}>
              <div className="row gy-2 overflow-hidden">

                <div className="col-12">
                  <div className="form-floating mb-3">
                    <input type="text" className={`form-control text-center  ${Formik.touched.details && Formik.errors.details ? 'is-invalid' :null}`} name="details"  onChange={Formik.handleChange} onBlur={Formik.handleBlur} id="lastName" placeholder="name@example.com" required />
                    <label htmlFor="lastName" className="form-label">Details</label>

                  </div>
                </div>

                <div className="co-12">
                  <div className="form-floating mb-3">
                    <input type="tel" className={`form-control text-center ${Formik.touched.Phone && Formik.errors.Phone ? 'is-invalid' :null}`} name="Phone"  onChange={Formik.handleChange} onBlur={Formik.handleBlur} id="Phone" placeholder="Phone" required />
                    <label htmlFor="Phone" className="form-label">Phone</label>

                  </div>
                </div>

                <div className="co-12">
                  <div className="form-floating mb-3">
                    <input type="text" className={`form-control text-center  ${Formik.touched.city && Formik.errors.city ? 'is-invalid' :null}`} name="city"  onChange={Formik.handleChange} onBlur={Formik.handleBlur} id="city" placeholder="city" required />
                    <label htmlFor="city" className="form-label">City</label>

                  </div>
                </div>

                <div className="col-12">
                  <div className="d-grid my-3">
                    <button className="btn bg-white fw-bold " type="submit"> Bay Now</button>
                  </div>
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
