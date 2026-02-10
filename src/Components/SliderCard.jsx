import React from 'react'

const SliderCard = ({ image, Title, Text }) => {
  
  return (
    <div className="flex flex-col w-full">
      <img src={image} alt={Title} />

      <div className="flex items-center justify-between">
        <div className="flex flex-col pt-[10px]">
          <h3 className="text-white font-bold">{Title}</h3>
          <span className="text-[#FF6600]">{Text}</span>
        </div>

        <div>
          <img
            src="/5thpagearrow.svg"
            alt="next"
            className="next-slide-arrow"
          />
        </div>
      </div>
    </div>
  )
}

export default SliderCard
