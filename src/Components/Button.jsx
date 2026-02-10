import { motion } from "framer-motion"
export default function Button({ text, Link, variant }) {
  const variants = {
    primary: "bg-[#FF6600]",
    secondary: "bg-black"
  };
  const selectedVariant = variants[variant] || variants.primary;
  return (
    <>
      <motion.button whileHover={{ scale: 1.05 }}
        className={`flex gap-[8px] font-medium text-white whitespace-nowrap capitalize items-center ${selectedVariant} rounded-3xl px-[25px] py-[10px]`}>
        {text}{selectedVariant === variants.primary ? <img src="/circlearrow.svg" alt="button" /> : <img src="/blackarrow.svg" alt="button" />}
      </motion.button>
    </>
  )
}