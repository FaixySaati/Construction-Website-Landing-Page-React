import HeroContent from "./TwoColumn"
import {motion} from "motion/react";

export default function Hero(){
    return(
    <section className=" bg-[#FFF5EB]">
    <div 
     className=" flex justify-evenly max-w-[1200px] gap-[66px]">
      <div>
      <HeroContent
      Tag="h1"
      BadgeText="Don't Miss Out!" 
      mainTitle="Bridging Ideas, Building Realities Civil"
      Highlighttext="Engineering"
      mainText="This structured process ensures a seamless and high-quality transformation of 
                            outdoor spaces.Would you like help crafting service descriptions or marketing
                             materials for your landscaping business."
      showButton={true}
      ButtonText="Discover more"
      Image="/page1webp.webp"
      CustomClass="flex flex-row-reverse"
       />
      </div>
      
      </div>
      </section>
    )
}