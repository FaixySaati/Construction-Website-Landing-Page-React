
import AboutContent from './TwoColumn'
  
export default function AboutUs(){
    return(
        <section>
        <div className="flex justify-center max-w-[1200px]  gap-[66px]">
          {/* <div className="w-[100%]">
          <AboutImage img="/2ndpage.webp"/>
          </div> */}
          <div className=""> 
          <AboutContent 
          Tag="h2"
          BadgeText="About us"
          mainTitle="Building Foundations for Business Growth"
          mainText="Commercial construction involves the design, development, and construction of structures intended for
                        business use. From office buildings and retail spaces to industrial complexes and hospitality"
          Lists={true}
          ListImage="/tickmark.svg"
          Image="/2ndpage.webp"
          PClass="pt-[18px] pb-[28px]"
          CustomClass="gap-[80px]"
          CeoInformation={true}
          >
          </AboutContent>
          
           
        </div>
          </div>
        </section>
    )
}