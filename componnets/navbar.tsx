import Image from 'next/image'
import { navbarLinks } from '@/lib/constants';
import Link from 'next/link';

const Navbar = () => {
  return (
      <nav className="w-full h-[108px] top-[65px] bg-[#280D0D]/35 rounded-[8px] border border-white/50 px-8">
        <div className='flex items-center justify-between w-full h-full'>
            <Image
                src="/MCWHITE.png"
                alt="MC Logo"
                width={78}
                height={78}
            />
            <ul className='flex items-center justify-between'>
                {navbarLinks.map((link) => (
                    <Link 
                        key={link.name} 
                        href={link.href} 
                    >
                        <span className='mx-4 text-white cursor-pointer font-cinzel font-bold text-[20px] leading-none transition-all duration-300 hover:text-white/20 hover:scale-105'>
                            {link.name}
                        </span>
                    </Link>
                ))}
            </ul>
            <Link 
                href="/" 
                className='px-[20px] py-[17px] bg-[#8C1313] text-white rounded-[8px] font-cinzel font-bold text-[20px] leading-none transition-all duration-300 hover:bg-[#8C1313]/90 hover:shadow-[0_0_15px_rgba(140,19,19,0.5)] hover:scale-105'
            >
                Join Us
            </Link>
        </div>
      </nav>
  )
}

export default Navbar