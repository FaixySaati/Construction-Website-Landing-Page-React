import React from 'react'
import Button from './Button'
import planList from '../Data/PlanList'

const FourClumn = ({ Title, Text, image, price, i }) => {
  const markerColor = {
    active: "bg-[#ff6600]",
    half: "bg-[#ff6600]",
    inactive: "bg-[#665f5f]"
  }
  const TextColor = {
    active: "text-[#ff6600]",
    half: "text-black",
    inactive: "text-[#665f5f]"
  }
  return (
    <div className='pt-[50px]'>
      <div className='justify-center flex items-center relative '>
        <div className='absolute w-full right-[0px] h-[1px] top-[15px] left-[0px] bg-[#EFEFEF]'>
        </div>
        <div className='justify-center flex items-center z-10'>
          <div className='flex flex-col items-center pr-[134px]'>
            <h4 className='font-bold'>{Title} </h4>
            <p>{Text}</p>
          </div>
          <div className='pr-[134px]'>
            {planList[i]?.map((ListItem, index) => {
              return (
                <div key={index} className='flex items-center gap-[8px]'>
                  <span className={`inline-flex w-2 h-2 rounded-full ${markerColor[ListItem.status]}`}>
                  </span>
                  <p className={`${TextColor[ListItem.status]}`}>{ListItem.text}</p>
                </div>
              )
            }
            )
            }

          </div>
          <div className='pr-[70px]'>
            <img src={image} />
          </div>
          <div className='flex flex-col items-center '>
            <h3 className='font-bold pb-[5px]'>{price}</h3>
            <p className="text-[#665f5f] pb-[10px]">/Per Month</p>
            <Button text="Choose Your Plan"/>
          </div>
        </div>
        <div className='absolute w-full right-0 h-[1px] bottom-[24px] left-[0px] bg-[#EFEFEF]'>
        </div>
      </div>
    </div>
  )
}

export default FourClumn
