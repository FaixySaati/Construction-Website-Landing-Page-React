import React from 'react'
import { motion } from "motion/react"
const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15
    }
  }

}
const item = {
  hidden: { opacity: 0, y: -70 },
  visible: { opacity: 1, y: 0 }
}
const Card = ({ TagImage, MainTitle, MainText, image }) => {
  return (
    <motion.div variants={container} initial="hidden" animate="visible"
      className="bg-white gap-[30px] w-[407px] py-[30px] px-[30px] rounded-4xl">
      <motion.img varaints={item} src={TagImage} />
      <motion.h3 variants={item}
        className='text-[22px] font-bold pt-[15px]'>{MainTitle}</motion.h3>
      <motion.p variants={item}
        className='text-[#555555] text-[16px] pt-[20px] pb-[46px]'>{MainText}</motion.p>
      <motion.img variants={item} src={image} />
    </motion.div>
  )
}

export default Card
