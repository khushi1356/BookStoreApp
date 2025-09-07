import React from 'react'
import list from '../../public/list.json'

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Cards from "./Cards";

function Freebook() {

const filterData= list.filter((data)=>{return data.category==="Free"});


  var settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  return (
    <>

    <div className='max-w-screen-2xl container mx-auto md:px-20 px-4'>
       <div>
           <h1 className='font-bold text-2xl pb-2'>Free Offered Books</h1>
      <p>Books are more than just pages — they are new worlds waiting to be explored.
Here, every free book is a chance to grow wiser without limits.
Pick one today and let your journey of knowledge begin.</p>
       </div>
   


   <div>
     <Slider {...settings}>
       {filterData.map((item)=>(
       <Cards item={item} key={item.id}/>
       ))}
      </Slider>
   </div>
 </div>
   </>
  )
}

export default Freebook