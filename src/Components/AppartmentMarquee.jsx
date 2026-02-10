
import MarqueeComponent from "react-fast-marquee";
const Marquee=MarqueeComponent.default || MarqueeComponent;
const categories=[
               { image:"/starsparkle.svg",
                 text:"luxury appartments"
               } ,

                {image:"/starsparkle.svg" ,
                    text:"Appartments"
                },             
                {image:"/starsparkle.svg", 
                 text:"Residential"
                },  
                 { image:"/starsparkle.svg",
                 text:"luxury appartments"
               } ,

                {image:"/starsparkle.svg" ,
                    text:"Appartments"
                },             
                {image:"/starsparkle.svg", 
                 text:"Residential"
                },            
                
                
];
console.log("check marquee:",Marquee);
export default function CategoryAppartments(){
    return(
        <div className=" flex items-center justify-center pt-[60px]">
            <div className="max-w-[1200px]">
        <Marquee pauseOnHover={true} speed={80}>
            {categories.map((items,index)=>(
              <div key={index} className="flex items-center justify-center mx-[60px] ">
                <div className="flex gap-[13px]">
                <img src={items.image} className="w-[20px] h-auto" />
                <h2 className="uppercase font-bold text-[22px]">{items.text}</h2>
                </div>
                </div>
            ))}
        </Marquee>
        </div> 
        </div>
    )
};