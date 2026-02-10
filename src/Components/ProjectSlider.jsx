
import React from 'react'

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import SliderCard from './SliderCard'
import SliderInfo from '../Data/ProjectSlider'
import SectionBadge from './SectionBadge'
import CommonSlider from './CommonSlider';
// const Slider = SliderModule.default; 
// const Slider = require('react-slick');

  // console.log("CHECKING SLIDER:", SliderComponent);


// arrows
const NextArrow = ({ onClick }) => {
  return (
    <div onClick={onClick} className="cursor-pointer absolute z-10 ml-[1100px] mt-[-516px]">
      <img src="/orangearrowwithbkg.svg" />
    </div>
  );
};
  const PrevArrow=({onClick})=>{
    return(
      <div onClick={onClick} className="cursor-pointer absolute z-10">
      <img src="/orangearrowwithbkg.svg" className=" ml-[1000px] mt-[-66px] rotate-180"/>
      </div>
    );
  };
const ProjectSlider = () => {
  const settings={
    slidesToShow:3,
    slidesToScroll:1,
    infinite:true,
    arrows:true,
    nextArrow:<NextArrow />,
    prevArrow:<PrevArrow />
  };
  return (
    <section className="bg-black ">
        <div className="flex flex-col">
      <div className="items-center text-center justify-center">
        <div className='flex flex-col justify-center items-center pb-[30px]'>
            <SectionBadge text="our projects"/>
            <h2 className='font-bold text-[45px] text-white'>Check Our Latest Projects</h2>
            <p className='whitespace-pre-line  text-white'>Commercial construction involves the design, development, and construction of
                        structures intended for business."</p>
            </div>
        
      </div>



      {/*  */}

      <div className=" pt-[100px] w-full">
         <CommonSlider data={SliderInfo}
         CardComponent={SliderCard}
         settings={settings}
         />

      </div>








      {/* <div className="relative pt-[60px] w-full"> */}
        {/* <Slider {...settings}> */}
        {/* {SliderInfo.map((items,index)=>{
            return(
        <div key={index}>
      <SliderCard 
      image={items.image}
      Title={items.Title}
      Text={items.Text}
      />
      </div>
            )
})} */}
{/* </Slider> */}
      {/* </div> */}
      </div>
    </section>
  )
}

export default ProjectSlider
