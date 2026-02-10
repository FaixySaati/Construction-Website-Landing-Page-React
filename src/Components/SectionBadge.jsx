export default function SectionBadge({text}){
    return(
        <div className="flex items-center gap-[10px] capitalize font-semibold text-[#FF6600] ">
        <img src="/page1icon.svg"/>
        {text}
        </div>
    )
}