import React from 'react'
import SectionBadge from './SectionBadge'
import Button from './Button'
import FourRows from './FourR'



const NextArrow = ({ onClick }) => {
  return (
    <div onClick={onClick} className="cursor-pointer absolute z-10 ml-[1110px] mt-[-540px]">
      <img src="/orangearrowwithbkg.svg" />
    </div>
  );
};
  const PrevArrow=({onClick})=>{
    return(
      <div onClick={onClick} className="cursor-pointer absolute z-10">
      <img src="/blackarrowwithbkg.svg" className="ml-[1000px] mt-[-138px] "/>
      </div>
    );
  };
const TeamMembers = () => {
  const settings={
    slidesToShow:3,
    slidesToScroll:1,
    infinite:true,
    arrows:true,
    nextArrow:<NextArrow />,
    prevArrow:<PrevArrow />,
    variableWidth:true,
    
  }
  return (
    <section className=" bg-[#F3F5F6]">
    <div className='flex justify-center'>
    <div>
        <FourRows
        BadgeText="team members"
        Title="Our Team Member"
        Text="We are a real estate firm with over 20 years of expertise, 
        We provide amazing locations to our partners and clients."
        ShowMemberCard={true}
        settings={settings}
        />
       </div>
    </div>
    </section>
  )
}

export default TeamMembers
