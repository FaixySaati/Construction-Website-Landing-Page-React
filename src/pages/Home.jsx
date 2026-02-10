import React from 'react'
import Header from '../Components/Header'
import AboutUs from '../Components/AboutUs'
import Services from '../Components/Services'
import Main from '../Components/Main'
import ChooseUs from '../Components/ChooseUs'
import NewsBlog from '../Components/NewsBlog'
import Testimonial from "../Components/Testimonial"
import Footer from '../Components/Footer'
import PricingPlan from '../Components/PricingPlan'
// import MemberCard from '../Components/MemberCard'
import TeamMembers from '../Components/TeamMembers'
import SliderCard from '../Components/SliderCard'
import ProjectSlider from '../Components/ProjectSlider'
import Logo from '../Components/WebsiteLogo'
import CategoryAppartments from '../Components/AppartmentMarquee'
// import AnimatedComponent from '../Components/AnimatedComponent'
// 
// import TeamMembers from '../Components/TeamMembers'
// import BlogCard from '../Components/BlogCard'

const Home = () => {
    return (
        <div>
            <div>
                <div>
                    {/* <AnimatedComponent> */}
                    <Header />
                    <Main />

                    <AboutUs />
                    <Services />

                    <ChooseUs />
                    <SliderCard />
                    <ProjectSlider />
                    <CategoryAppartments />
                    <PricingPlan />

                    {/* 
            <TeamMembers/> */}
                    {/* <BlogCard/> */}

                    <Testimonial />
                    {/* <MemberCard/> */}
                    <TeamMembers />
                    <Logo />
                    <NewsBlog />
                    <Footer />
                    {/* </AnimatedComponent> */}
                </div>

            </div>
        </div>
    )
}

export default Home
