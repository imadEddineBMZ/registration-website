import Navbar from "./navbar"
const Page1 = () => {
  return (
    <section className="relative flex flex-col h-screen w-full border-2 border-amber-500">
      <div className="absolute w-full px-16 top-[65px]">
        <Navbar />
      </div>
    </section>
  )
}

export default Page1