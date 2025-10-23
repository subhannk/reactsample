import React from 'react'
import './Sample.css'
import img1 from '../assets/img1.jpg'
import img2 from '../assets/img2.jpg'
import img3 from '../assets/img3.jpg'
import Carousel from 'react-bootstrap/Carousel';
// import Button from './Button'

function Sample() {

  // const inline={
  //   color: "red"
  // }
  
  return (

    <div className=" container BG" >

<div className='divp'>
    <div className='div1'><img src={img1} alt="" width={200} height={150} style={{}} />
    <h3 style={{textAlign:'center'}}>mern</h3>
    <p style={{fontSize:13,  textAlign:'center'}}>The MERN stack is a popular collection of technologies used to build full-stack web applications.</p>
     <button className='btn1' >click me</button>
    </div>
    <div className='div2'><img src={img2} alt="" width={200}  height={150} />
    <h3 style={{textAlign:'center'}}>mern</h3>
    <p style={{fontSize:13,  textAlign:'center'}}>The MERN stack is a popular collection of technologies used to build full-stack web applications. </p>
      <button className='btn1' >click me</button>
    </div>
    <div className='div3'><img src={img3}  alt="" width={200} height={150} />
    <h3 style={{textAlign:'center'}}>mern</h3>
    <p style={{fontSize:13, textAlign:'center'}}>The MERN stack is a popular collection of technologies used to build full-stack web applications. </p>
     <button className='btn1' > click me</button>
    </div>


</div>

{/* style inline with function name */}
{/* <div><h1 style={inline}>inline style</h1></div> */}

    </div>

  )
}

export default Sample
