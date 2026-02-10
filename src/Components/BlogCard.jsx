export default function BlogCard({ image, date, time, text }) {
    return (
        <div className="flex flex-col">
            <div>
                <img src={image} />
            </div>
            <div className="flex text-[#555555] gap-[20px] text-[14px] pt-[15px]">
                <p>{date}</p>
                <p>{time}</p>
            </div>
            <div className="flex items-center ">
                <p className="font-medium text-[22px] whitespace-pre-line pt-[20px] pb-[30px]">{text}</p>
            </div>
            <div className="flex gap-[10px]">
                <img src="./ninthpagebottomicon.svg" />
                <p>Read More</p>
            </div>
        </div>
    )
}