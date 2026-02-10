import CommonSlider from "./CommonSlider"
import MarqueeComponent from "react-fast-marquee";
const Marquee=MarqueeComponent.default || MarqueeComponent;
const Logos=[
               { image:"/frstlogo9.webp"} ,
                {image:"/seclogo9.webp" },             
                {image:"/thirdlogo9.webp" },            
                {image:"/seclogo9.webp" },
                {image:"/fifthlogo9.webp" },                
                {image:"/sixthlogo9.webp" }
                
];
console.log("check marquee:",Marquee);
export default function Logo(){
    return(
       <section>
        <div className="max-w-[1200px]">
        <Marquee pauseOnHover={true} speed={80}>
            {Logos.map((items,index)=>(
              <div key={index} className="flex items-center justify-center mx-[60px] ">
                <img src={items.image} />
                </div>
            ))}
        </Marquee>
        </div>
        </section>
    )
};