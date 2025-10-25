import Navbar from "./navbar"
import Image from "next/image"
const Page1 = () => {
  return (
    <section className="flex flex-col h-screen w-full">
      <div className="w-full  lg:px-16 lg:mt-16 px-[20px] mt-[16px]">
        <Navbar />
      </div>
      <div className="flex flex-col items-center justify-center mt-20 gap-[15.4px]">
        <div className="flex flex-col justify-center items-center">
          <div className="flex justify-center items-center">
            <Image
            src="/union1.svg"
            alt="Hero Image"
            width={700}
            height={114}
            className=""
          />
          </div>
          <div className="flex flex-col items-center justify-center gap-[20px]">
            <h1 className="text-white font-bold text-[76.02px] w-[523px] text-center -mt-12 font-cinzel-decorative">Micro Club</h1>
            <p className="text-white text-[34.41px] -mt-8">let's experiance it</p>
          </div>
        </div>
        <div className="flex items-center justify-between w-[457.6337890625] h-[79.12105560302734]">
          <div>
            <Image
              src="/left.svg"
              alt="left Arrow"  
              width={36.959999084472656}
              height={38.633670806884766}
            />
          </div>
          <div className="flex items-center justify-center w-[352.45962282851855] h-[77.0150675263677] countdown-background">
            <span className="text-white font-bold text-[50px] font-cinzel-decorative">
              00 : 00 : 00
            </span>
          </div>
          <div>
            <Image
              src="/right.svg"
              alt="right Arrow"  
              width={36.959999084472656}
              height={38.633670806884766}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Page1