import React from 'react'

const MemberCard = ({image,Name,Profession,AllIcons,color}) => {
  return (
    <div style={{backgroundImage:`url(${image})`}}
    className="bg-no-repeat bg-cover w-auto rounded-3xl h-[400px] ">
        <div>
           
         <div className='ml-[330px] pt-[18px] '>
            <div>
            <img className="" src="/share.svg"/>
             {AllIcons &&
            <div className='flex flex-col gap-[5px] pt-[5px] pr-[12px]'>
                <img className="w-[100%]" src="/facebook.svg"/>
                <img className="w-[100%]" src="/twitter.svg"/>
                <img className="w-[100%]" src="/linkedin.svg"/>
                <img className="w-[100%]" src="/instagram.svg"/>
             </div>
         }
         </div>
        
         </div>
         
        </div>
      <div className={`${color==="orange"?'bg-[#ff5C00] mt-[40px] ml-[20px]':'mt-[218px] ml-[20px] bg-black'}  w-[90%] h-[20%] flex flex-col items-center justify-center rounded-2xl text-white`}>
        <div className="text-center">
        <h4 className="text-[22px] font-semibold">{Name}</h4>
        <span className="text-[16px]">{Profession}</span>
        </div>
      </div>
    </div>
  )
}

export default MemberCard
