import React from 'react'
import { ThreeCircles } from 'react-loader-spinner'

export default function Loader() {
  return (
    <div className='d-flex justify-content-center vh-100 w-100 align-items-center'>

      <ThreeCircles
visible={true}
height="50"
width="50"
color="#4fa94d"
ariaLabel="three-circles-loading"
wrapperStyle={{}}
wrapperClass=""
/>
      
    </div>
  )
}
