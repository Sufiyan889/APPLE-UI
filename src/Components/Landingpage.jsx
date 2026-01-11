import React from 'react'
import img from '../../public/three-iphone17pro-specifications-600x560.png'
import style from './Landingpage.module.css'
import img2 from '../../public/GadgetMatch-20190914-Apple-Watch-5-Series-5-01.jpg'
import img3 from '../../public/mini-6.png'
import img4part1 from '../../public/67f016048e5d69c8d719d483_6786c9ac25e1c028393a3efc_677e5cfdb5bf120ff84f1fe7_fitness-plus-hero-bakari-1600.jpeg'
import img4part2 from '../../public/download1111.jpeg'
import img5part1 from '../../public/Apple-Watch-Ultra-3-hero-250909_big.jpg.large.jpg'
import img5part2 from '../../public/Apple-AirPods-Pro-3-hero-250909-crop.jpg'
const Landingpage = () => {
    const firstsec = {
        background: `url(${img})` ,
    backgroundSize: "cover",
    height: "600px", 
    backgroundRepeat: "no-repeat",
    textAlign: "center",
    marginBottom: "6pc"
    }
    const btn2 = {
        backgroundColor: "transparent",
        color: "blue",
        width: "120px"
    }
    const secondsec = {
        background: `url(${img2})`,
         backgroundSize: "cover",
    height: "560px", 
    backgroundRepeat: "no-repeat",
    textAlign: "center",
    marginBottom: "4pc"
    }
    const thirdsec = {
        background: `url(${img3})`,
         backgroundSize: "cover",
    height: "580px", 
    backgroundRepeat: "no-repeat",
    textAlign: "center",
    paddingTop: "1pc"
    }
    const secondimg3 = {
        height: "65px",
        width: "90px",
        marginTop: "-24px"
    }
    const fourthsec = {
   display : "flex",
   gap: "1pc",
   marginLeft: "3pc",
   marginTop: "7pc"
    }
    const part1 ={
        textAlign: "center",
         background: `url(${img4part1})`,
         backgroundSize: "cover",
         height: "550px",
         width: "600px",
    backgroundRepeat: "no-repeat",
    paddingTop: "2pc"
    }
    const part2 ={
        textAlign: "center",
         background: `url(${img4part2})`,
         backgroundSize: "cover",
         height: "550px",
         width: "650px",
    backgroundRepeat: "no-repeat",
    paddingTop: "3pc"
    }
    const fifthsec = {
   display : "flex",
   gap: "1pc",
   marginLeft: "3pc",
   marginTop: "1pc"
    }
    const part11 ={
        textAlign: "center",
         background: `url(${img5part1})`,
         backgroundSize: "cover",
         height: "550px",
         width: "600px",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    paddingTop: "2pc"
    }
    const part22 ={
        textAlign: "center",
         background: `url(${img5part2})`,
         backgroundSize: "cover",
         height: "550px",
         width: "650px",
    backgroundRepeat: "no-repeat",
    paddingTop: "3pc"
    }
  return (
    <>
      <div style={firstsec}>
      <h1>iPhone</h1>
      <h3>Say hello to the latest generation of iPhone</h3>
      <button>Learn More</button>
      <button className='style.btn2' style={btn2}>Shop iPhone</button>
      </div>
      <div style={secondsec}>
      <h1><img src="../public\download-removebg-preview (5).png" style={secondimg3}/>WATCH SERIES 11</h1>
      <h3>Turn resolutions into routines <br />Quit quitting your fitness goals</h3>
      <button>Learn More</button>
      <button className='style.btn2' style={btn2}>Buy</button>
      </div>
      <div style={thirdsec}>
       <h1>iPad <span style={{color: "rgba(83, 83, 255, 1)", fontFamily: "cursive"}}>air</span></h1>
      <h3>Now supercharged by the M3 chip</h3>
      <button>Learn More</button>
      <button className='style.btn2' style={btn2}>Buy</button> 
      </div>
      <div style={fourthsec}>
      <div style={part1}>
      <h2><img src="../public\download-removebg-preview (5).png" style={{height:"40px",width: "60px", marginTop: "-1pc"}}/>Fitness+</h2>
      <h2 style={{fontSize: "23px"}}>Start the year strong with guided <br /> workouts and meditation</h2>
      <button>Learn More</button>
      <button className='style.btn2' style={btn2}>Buy</button> 
      </div>
      <div style={part2}>
      <h1 style={{fontSize: "43px", color: "white"}}>MacBook Pro 14"</h1>
      <h2 style={{fontSize: "27px", color: "white"}}>Supercharged by M5</h2>
      <button>Learn More</button>
      <button className='style.btn2' style={btn2}>Buy</button> 
      </div>
      </div>
       <div style={fifthsec}>
      <div style={part11}>
      <h2 style={{color: "white"}}><img src="../public\download-removebg-preview4.png" style={{height:"50px",width: "70px", marginTop: "-1pc" ,marginRight: "-1pc"}}/>WATCH ULTRA 3</h2>
      <h2 style={{fontSize: "23px",color: "white"}}>Personal Beast</h2>
      <button>Learn More</button>
      <button className='style.btn2' style={btn2}>Buy</button> 
      </div>
      <div style={part22}>
      <h1 style={{fontSize: "39px", color: "black"}}>AirPods Pro 3</h1>
      <h2 style={{fontSize: "23px", color: "black"}}>The world's best in-ear <br />Active Noise Cancellation</h2>
      <button>Learn More</button>
      <button className='style.btn2' style={btn2}>Buy</button> 
      </div>
      </div>
    </>
  )
}

export default Landingpage
