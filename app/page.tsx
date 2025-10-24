import Page1 from "@/componnets/page1";
export default function Home() {
  return (
    <div className="relative w-full  bg-black overflow-x-hidden border-2 border-b-blue-950">
      <div
        className="absolute top-0 left-0 w-full h-[6416px] background-container bg-black"
      ></div>
      <div className="relative z-10 h-[6416px]">
        <Page1 />
      </div>
    </div>
  );
}
