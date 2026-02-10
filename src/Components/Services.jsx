
// import Button from "./Button"
// 
import FourRows from "./FourR"
import Card from "./Card"

export default function Services(){
    return(
        <section className=" bg-[#f3f5f6] ">
        <div>
        <div>
         <FourRows 
         BadgeText="Services"
          Title="Your Best Possible Solutions"
          Text="Commercial construction involves the design, development, and construction
         of structures intended for business use. From office buildings"
         ButtonText="browse all Services" />
        </div>
        <div className="flex gap-[30px] pt-[60px]">
         <Card
         TagImage="/constructionlogo.svg"
         MainTitle="Pre-Construction Services"
         MainText="Site assessment & feasibility studies Permit acquisition & regulatory compliance."
         image="/constructionpicture.webp"
         />
         <Card
          TagImage="/painting.svg"
         MainTitle="Renovation & Remodeling"
         MainText="Office space expansion & redesign Retail store remodeling & fit-outs."
         image="/Renovation.webp"
         />
         <Card
          TagImage="/architecture.svg"
         MainTitle="Architecture Design"
         MainText="All living, dining, kitchen and play areas were devised by attached to the home."
         image="/architecture.webp"
         />
        </div>
        </div>
        </section>
    )
}