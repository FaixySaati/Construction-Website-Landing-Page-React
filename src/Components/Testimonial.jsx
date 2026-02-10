import React from 'react'
import SectionBadge from './SectionBadge'

const Testimonial = () => {
  return (
  <section>
        <div className='bg-[rgb(255,255,255)] flex max-w-[1200px] relative items-center justify-center gap-[60px]'>
            <div className='flex flex-col pt-[20px]'>
                
                <div className="section-badge">
                    
                    <SectionBadge text="Testimonial"/>
                </div>
                <div>
                    <h2 className='pt-[10px] pb-[40px] text-[45px] font-bold'>What Our Customers Says</h2>
                </div>
                <div>
                    <img src="./eigthpagels.webp"/>
                </div>
            </div>
            <div className='absolute z-2 mb-[-200px] rounded-2xl bg-white w-[40%] py-[30px] px-[35px]'>
                <div className='flex gap-[3px]'>
                    <img src="./starpage8.svg"/>
                    <img src="./starpage8.svg"/>
                    <img src="./starpage8.svg"/>
                    <img src="./starpage8.svg"/>
                    <img src="./starpage8.svg"/>
                </div>
                <p className='text-[16px] leading-[33px] text-[#555555] pt-[5px]'>"Home is where love resides, memories are created, and dreams are nurtured. I have found my sanctuary
                    in this beautiful property. Finding the perfect that resonates with your own"</p>
                <div className='absolute ml-[350px] mt-[5px] z-2 '>
                    <img src="./8thpageiconmiddle.svg"/>
                </div>

                <div className='flex gap-[8px] items-center pt-[30px]'>
                    <div>
                        <img src="./Relphedwards.webp"/>
                    </div>
                    <div>
                        <h4 className='text-[18px] font-bold '>Ralph Edwards</h4>
                        <p className='text-[#555555]'>Property Expert</p>
                    </div>
                </div>
            </div>
            <div >
                <img src="./eigthpagers.webp"/>
            </div>
        </div>
    </section>




  )}


export default Testimonial
