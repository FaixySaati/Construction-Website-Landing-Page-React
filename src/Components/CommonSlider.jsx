import React from 'react'
import SlickSlider from "react-slick";
const Slider = SlickSlider.default || SlickSlider;
console.log("SliderCard Value:", Slider);
console.log("SliderCard Type:", typeof Slider);




const CommonSlider = ({data,CardComponent,settings}) => {
  //   const defaultSettings={
  //   slidesToShow: 3,
  //   slidesToScroll: 1,
  //   infinite: true,
  //   arrows: true,
  //   // dots:true,
    
  //   responsive: [
  //     { breakpoint: 1024, settings: { slidesToShow: 2 } },
  //     { breakpoint: 768, settings: { slidesToShow: 1 } },
  //   ],
  //   ...settings,
    
  // };
  return (
    <div className="w-full flex ">
    <div className=" max-w-[1200px] ">
      <Slider {...settings}>
      {data.map((items,index) => (
            <div key={index} className="px-[10px] " >
                <CardComponent {...items}/>
            </div>
      )
      )}
      </Slider>
    </div>
    </div>
  )
}
 
export default CommonSlider
