import SectionBadge from "./SectionBadge";
import Button from "./Button";
import BlogData from "../Data/BlogData";
import BlogCard from "./BlogCard";
import MemberCard from "./MemberCard";
import MemberInfo from "../Data/MemberInfo";
import CommonSlider from "./CommonSlider";

function FourRows({BadgeText,Title,Text,ButtonText,featuresList,ShowBlogCard,ShowMemberCard,settings,variant}){
 return(
    <div className="flex flex-col justify-between">
    <div className="flex items-center justify-between">
    <div className="flex flex-col ">
     {BadgeText && <SectionBadge text={BadgeText} />}
     <h2 className="font-bold text-[45px]">{Title}</h2>
     {Text && <p className=" whitespace-pre-line text-[16px] text-[#555555] pt-[20px] ">{Text}</p>}
    </div>
    {/* <div className="flex justify-between items-center ">
        
     <div className="">
     
     </div>
      
      <div>

      </div>
        </div> */}
    <div className="mt-[100px]">
    {ButtonText && <Button text={ButtonText} variantType={variant}/>}
    </div>
    </div>
    {featuresList &&   
     <div className="flex pt-[40px] gap-[38px]">
                            <div className="flex flex-col gap-[40px]">  
                            <div className="flex mr-[60px] relative">
                            <div className="absolute ml-[-75px]  mt-[-15px] z-2">
                                <img src="./one.svg"/>
                            </div>
                            <div className="flex flex-col items-start">
                                <h3 className="font-bold text-[22px]">Qualified Planning</h3>
                                <p>These properties are used for business purposes, such as office buildings, retail
                                    spaces,
                                    warehouses,</p>
                            </div>
                            </div>



                            {/* 2nd */}
                            <div className="flex relative">  
                            <div className="flex mr-[60px]">
                            <div className="absolute ml-[-75px] mt-[-15px] z-2">
                                <img src="./two.svg"/>
                            </div>
                            <div className="flex flex-col items-start">
                                <h3 className="font-bold text-[22px]">Construction Quality</h3>
                                <p >These properties are used for business purposes, such as office buildings, retail
                                    spaces,
                                    warehouses,</p>
                            </div>
                            </div>
                            </div>
                           
                            {/* </div> */}
                            </div>
                            <div className="flex flex-col gap-[40px]">  
                            <div className="flex mr-[60px] relative">
                            <div className="absolute ml-[-75px]  mt-[-15px] z-2">
                                <img src="./three.svg"/>
                            </div>
                            <div className="flex flex-col items-start">
                                <h3 className="font-bold text-[22px]">Proffesional Design</h3>
                                <p>These properties are used for business purposes, such as office buildings, retail
                                    spaces,
                                    warehouses,</p>
                            </div>
                            </div>



                            {/* 4th */}
                            <div className="flex">  
                            <div className="flex mr-[60px] relative">
                            <div className="absolute ml-[-75px]  mt-[-15px] z-2">
                                <img src="./four.svg"/>
                            </div>
                            <div className="flex flex-col items-start">
                                <h3 className="font-bold text-[22px]">Expert Worker</h3>
                                <p >These properties are used for business purposes, such as office buildings, retail
                                    spaces,
                                    warehouses,</p>
                            </div>
                            </div>
                            </div>
                           
                            {/* </div> */}
                            </div>
                        </div>
                        }

   {/* BlogCard */}
   {ShowBlogCard && (
  <div className="flex pt-[60px] gap-[20px]">
    {BlogData.map((items, index) => (
      <div key={index}>
        <BlogCard
          image={items.image}
          date={items.date}
          time={items.time}
          text={items.text}
        />
      </div>
    ))}
  </div>
)}


   {/* member card */}
   {ShowMemberCard &&
   <div className="flex pt-[80px]">
      {/* {MemberInfo.map((items,index)=>{
 
      }
    
      ) */}
      <CommonSlider
        data={MemberInfo}
        CardComponent={MemberCard}
        settings={settings}
        />
    
   </div>

   } 
    
   

</div>

 )
}
export default FourRows