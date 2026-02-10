import FourClumn from './FourClumn'
import SectionBadge from './SectionBadge'
import React from 'react'
import data from '../Data/fourColumnData'


const PricingPlan = () => {
  return (
    <div className='py-[120px]'>
    <div className='flex flex-col justify-center items-center pb-[30px]'>
    <SectionBadge text="Pricing Plan"/>
    <h2 className='font-bold text-[45px]'>Choose Your Perfect Plan</h2>
    <p className='whitespace-pre-line text-[#555555]'>Commercial construction involves the design, development, and construction of 
        structures intended for business.</p>
    </div>
    <div>       
        {data?.map((dataItem,index)=>{
          return(
            <div key={index}>
           <FourClumn {...dataItem}/>
           </div>
          )
        })}
    </div>


<div className="flex items-center justify-center pt-[120px]">
                <video max-width="100%" controls poster="/video.webp">
                <source src="/constructionvideo.mp4" type="video/mp4"/>
                </video>
            </div>


    {/* video */}
     
    </div>






    
  )
}

export default PricingPlan
