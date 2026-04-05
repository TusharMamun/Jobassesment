import { CiCirclePlus } from 'react-icons/ci'
import { FaStar } from 'react-icons/fa'
import heroImg from '../../assets/hero.png'
import sidimg from '../../assets/Sideimg.png'
import Container from '../Container'
import ImgCard from './ImgCard'

const DeleveryResult = () => {
  return (
    <Container>
      <div className='flex flex-col lg:flex-row gap-8 lg:gap-12 items-start py-12 sm:py-16'>

        {/* Left — big image */}
        <div className='w-full lg:w-[38%] flex-shrink-0'>
          <img
            src={sidimg}
            alt="team"
            className='w-full h-[300px] sm:h-[380px] lg:h-full object-cover rounded-xl'
          />
        </div>

        {/* Right — content */}
        <div className='flex-1 flex flex-col gap-6'>

          {/* Label + heading */}
          <div>
            <p className='text-xs uppercase tracking-widest text-gray-500 mb-3'>Fun Facts</p>
            <h2 className='text-xl sm:text-2xl md:text-3xl font-semibold leading-tight'>
              Consistently delivering impactful results through a perfect blend of design and functionality.
            </h2>
          </div>

          {/* Cards — two columns */}
          <div className='grid grid-cols-2 gap-3'>

            {/* Left column */}
            <div className='flex flex-col gap-3'>

              {/* Card 1 — Successful projects (small, white) */}
              <div className='border border-gray-200 rounded-2xl p-5 flex items-center justify-between bg-white'>
                <p className='text-sm text-gray-500 leading-snug'>Successful projects<br />completed</p>
                <span className='text-3xl sm:text-4xl font-bold'>2k+</span>
              </div>

              {/* Card 3 — Dark image card (tall) */}
              <div className='relative bg-black rounded-2xl overflow-hidden h-[220px] sm:h-[260px] flex flex-col justify-between py-3'>
                {/* ImgCard at top */}
                <div className='flex items-center justify-center'>
                  <ImgCard />
                </div>
                {/* Text at bottom */}
                <div className='px-4 pb-2'>
                  <p className='text-white text-sm font-semibold leading-snug'>
                    More than 2k+ projects completed—each crafted to deliver real-world results for ambitious brands.
                  </p>
                  <p className='text-gray-400 text-xs mt-1'>deliver real-world results for ambitious brands.</p>
                </div>
              </div>

            </div>

            {/* Right column */}
            <div className='flex flex-col gap-3'>

              {/* Card 2 — Rating (tall, white) */}
              <div className='border border-gray-200 rounded-2xl p-5 flex flex-col gap-3 bg-white'>
                <div className='flex gap-1'>
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className='text-orange-400 text-base' />
                  ))}
                </div>
                <p className='text-5xl sm:text-6xl font-bold'>4.9/5</p>
                <hr className='border-gray-200   my-9'   />
                <p className='text-sm text-gray-500 leading-relaxed  my-5'>
                  We offer end-to-end creative solutions that make brands unforgettable.
                </p>
                <button className='flex items-center gap-2 mt-1 group w-fit'>
                  <div className='bg-black rounded-full p-2 group-hover:scale-110 transition-transform duration-200'>
                    <CiCirclePlus size={16} className='text-white' />
                  </div>
                  <span className='text-xs uppercase tracking-widest font-semibold'>Hire Us Now</span>
                </button>
              </div>

              {/* Card 4 — Worldwide (small, dark) */}
              <div className='relative bg-gray-700 rounded-2xl overflow-hidden h-[90px] sm:h-[100px]'>
                <img src={heroImg} alt="worldwide" className='w-full h-full object-cover opacity-30' />
                <div className='absolute inset-0 flex items-center justify-between px-5'>
                  <p className='text-white text-sm font-medium leading-snug'>
                    Worldwide base<br />around the world
                  </p>
                  <span className='text-white text-3xl font-bold'>5+</span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </Container>
  )
}

export default DeleveryResult
