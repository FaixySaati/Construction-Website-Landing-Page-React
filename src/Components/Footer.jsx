import React from 'react'
import Button from './Button'

const Footer = () => {
  return (
    <footer>
    <section className=' bg-black'>
      <div className="flex flex-col max-w-[1200px]">
      <div className="text-white pb-[34px]">
            <div className="flex items-center justify-between">
              <div className="max-w-[600px]">
                <h2 className='font-semibold text-[45px] leading-tight'>Newsletter To Get Updated
                     The Latest News</h2>
              </div>
              <div className="flex gap-[10px] justify-between">
                <input type="email" placeholder="Enter Your Email" required className='p-[15px] w-[400px] h-[50px] border-2 rounded-4xl'/>
                <Button className="" text="Subscribe"/>
              </div>
            </div>


            {/*  */}
            <div className=" flex gap-[50px] pt-[60px]">
              <div className="flex flex-col flex-[30%] gap-[15px]">
                <img className="w-[70%]" src="./headerimg.svg"/>
                <p className='whitespace-pre-line'>Rapidiously myocardinate cross-platform intellectual capital model.
                  Appropriately create interactive infrastructures</p>
                    <div className="flex gap-[10px]">
                        <img src="./linkedinwithblackbkg.svg" alt="linkedin" className="Icon"/>
                        <img src="./insta.svg" alt="instagram" className="Icon"/>
                        <img src="./fb.svg" alt="facebook" className="Icon"/>
                        <img src="./twitterwithblackbkg.svg" alt="twitter" className="Icon"/>
                    </div>
                </div>
                <div className="flex flex-col flex-[25%] gap-[15px]">
                    <h3>Get In Touch</h3>
                    <div className="flex gap-[8px]">
                        <img src="./address.svg" alt="address"/>
                        <a href="789 Inner Lane, Holy park,California, USA">789 Inner Lane, Holy park,California,
                            USA</a>
                    </div>
                    <div className="flex gap-[8px]">
                        <img src="./call.svg" alt="call"/>
                        <ul>
                            <li className='flex gap-[10px] whitespace-nowrap'><a href="tel:+00 123 456 7890">+00 123 456 7890 </a></li>
                            <li className='flex gap-[10px] whitespace-nowrap'><a href="tel:+00 987 654 3210">+00 987 654 3210</a></li>
                        </ul>
                    </div>
                    <div className="flex gap-[8px]">
                        <img src="./email.svg" alt="email"/>
                        <ul>
                            <li className='flex gap-[10px] whitespace-nowrap'><a href="infomailrealar@gmail.com">infomailrealar@gmail.com</a></li>
                            <li className='flex gap-[10px] whitespace-nowrap'><a href="supportmail01@gmail.com">supportmail01@gmail.com</a></li>
                        </ul>
                    </div>
                </div>
                <div className='flex flex-col flex-[25%] gap-[15px]'>
                    <h3>Useful Link</h3>
                    <ul className='flex flex-col gap-[15px]'>
                        <li className='flex gap-[10px] whitespace-nowrap'><img src="./footerarrow.svg"/>
                            <a href="#">About Us</a>
                        </li>
                        <li className='flex gap-[10px] whitespace-nowrap'><img src="./footerarrow.svg"/>
                            <a href="#">Contact Us</a>
                        </li>
                        <li className='flex gap-[10px] whitespace-nowrap'><img src="./footerarrow.svg"/>
                            <a href="#">Residential Projects</a>
                        </li>
                        <li className='flex gap-[10px] whitespace-nowrap'><img src="./footerarrow.svg"/>
                            <a href="#">Commercial Construction</a>
                        </li>
                        <li className='flex gap-[10px] whitespace-nowrap'><img src="./footerarrow.svg"/>
                            <a href="#">Appointment</a>
                        </li>
                    </ul>
                </div>
                <div className='flex-[20%] flex flex-col gap-[15px]'>
                    <h3>Explore</h3>
                    <ul className='flex flex-col gap-[15px]'>
                        <li className='flex gap-[10px] whitespace-nowrap'><img src="./footerarrow.svg"/>
                            <a href="#">Modern Construction</a>
                        </li>
                        <li className='flex gap-[10px] whitespace-nowrap'><img src="./footerarrow.svg"/>
                            <a href="#">Residential Projects</a>
                        </li>
                        <li className='flex gap-[10px] whitespace-nowrap'><img src="./footerarrow.svg"/>
                            <a href="#">Service Details</a>
                        </li>
                        <li className='flex gap-[10px] whitespace-nowrap'><img src="./footerarrow.svg"/>
                            <a href="#">Testimonal</a>
                        </li>
                        <li className='flex gap-[10px] whitespace-nowrap'><img src="./footerarrow.svg"/>
                            <a href="#">My account</a>
                        </li>
                    </ul>
                </div>

            </div>
        </div>
        {/* <div class="scroll-to-top-btn">
            <!-- <button id="scroll-to-btn">
                ↑
            </button> -->
            <a href="#header-top"><img src="./scrollbtn.svg"/></a>
             */}
        <div className="ml-[1130px]">
            <a href='#header'> <img src="./scrollbtn.svg"/></a>
        </div>
        
        </div>
     </section>
     <div className="bg-[#332e27] py-[20px] w-full">
            <div className="flex justify-between mx-auto text-white max-w-[1200px]">
                <div>
                    <span>
                        Copyright © 2025 <a className="text-[#ff5C00]" href="#">Builda</a>, All rights reserved.
                    </span>
                </div>
                <div >
                    <ul className="flex gap-[10px] whitespace-nowrap">
                        <li><a href="#">Terms of Service</a></li>
                        <li><a href="#">Privacy policy</a></li>
                        <li><a href="#">Cookies</a></li>
                    </ul>
                </div>
            </div>
        </div>
    </footer>
  )
}

export default Footer
