import FourRows from "./FourR";

export default function ChooseUs(){
    return(
        <div className="flex justify-center items-center w-full">
            <div className="flex justify-center gap-[80px] max-w-[1200px] pb-[100px]">
             <div>
                <img className="w-[100%] h-[100%]" src="/forthpageimg.webp"/>
             </div>
             <div className="pt-[100px]">
             <div>
                <FourRows
                BadgeText="Why Choose Us"
                Title="Where Vision Meets Construction."
                Text="Commercial construction involves the design, development, and construction of structures intended
                        for business use. From office building."
                featuresList={true}
                />
             </div>
                       






             </div>
            </div>
        </div>
    )
}