
import navLinks from "../Data/NavLinks"
import Button from "./Button"
export default function Header() {
   return (
      <div id="header" className="flex bg-black items-center justify-center rounded-b-2xl gap-28 py-[20px] px-[20px] md:py-[100px] px:[50px] lg:py-[20px] xl:px-[80px]">
         <img src="/headerimg.svg" />
         <div className="text-white flex gap-[40px] hidden capitalize xl:flex">
            {navLinks.map((item, index) =>
            (<p key={index}>{item}</p>
            ))}
         </div>
         <Button text="Get a quote" />
      </div>
   )
}