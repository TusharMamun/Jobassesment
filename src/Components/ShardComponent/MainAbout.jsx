import { useEffect, useRef, useState } from 'react'
import Container from '../Container'
import { avatars } from '@/data/data'
import ceoimg from '../../assets/CeoImage.png'
import bedgh from '../../assets/bedgh.png'

const useCountUp = (end, duration = 2.5) => {
  const [count, setCount] = useState(0)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      let current = 0
      const totalFrames = duration * 60
      const step = end / totalFrames
      const timer = setInterval(() => {
        current += step
        if (current >= end) {
          setCount(end)
          clearInterval(timer)
        } else {
          setCount(Math.floor(current))
        }
      }, 1000 / 60)
    })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [end, duration])

  return [count, ref]
}

const MainAbout = () => {
  const [years, yearsRef] = useCountUp(25, 2.5)
  const [happyUsers, happyUsersRef] = useCountUp(1200, 2.5)

  return (
    <Container>
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-14 gap-4'>
        {/* Left side */}
        <div className='bg-white p-4 sm:p-6 lg:p-8 rounded-md sm:col-span-1 lg:col-span-3'>
          <div className='border-b-[1px]'>
            <div className='flex items-start mb-6 sm:mb-8 lg:mb-10'>
              <div>
                <h1 className='text-6xl sm:text-7xl lg:text-9xl font-normal text-black' ref={yearsRef}>
                  {years}
                </h1>
                <span className='text-gray-400 font-extralight text-sm sm:text-base lg:text-[18px]'>
                  Years of experience
                </span>
              </div>
              <span className='text-5xl sm:text-6xl lg:text-8xl font-light text-gray-400'>+</span>
            </div>
          </div>
          
          <div className='mb-12 sm:mb-16 lg:mb-20'>
            <h1 className='text-base sm:text-lg lg:text-xl font-normal text-gray-400'>
              Explore how we transform ideas into extraordinary digital experiences.
            </h1>
          </div>
          
          <div className="mt-4 sm:mt-6 lg:mt-8 pt-2 sm:pt-3 lg:pt-4">
            <div className="relative">
              <div className="flex flex-col items-start">
                <div className="avatar-group flex items-center -space-x-1">
                  {avatars.map((avatar, index) => (
                    <div
                      key={avatar.id}
                      className="relative avatar"
                      style={{ zIndex: avatars.length - index }}
                    >
                      <div className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 rounded-full overflow-hidden">
                        <img
                          src={avatar.imageUrl}
                          alt={avatar.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <h1 className="text-base sm:text-lg lg:text-xl font-bold text-gray-800 mt-2 sm:mt-3 ml-0">
                  <span ref={happyUsersRef}>{happyUsers}</span>+ <span className="font-normal text-gray-500">happy users review</span>
                </h1>
              </div>
            </div>
          </div>
        </div>

        {/* Middle */}
        <div className='relative sm:col-span-1 lg:col-span-8 min-h-[400px] sm:min-h-[500px] lg:min-h-[600px]'>
          <div className='bg-[#0A0A0A] h-full border-rose-300 border-2 rounded-md relative bottom-0 left-0 right-0'>
            <div className='text-white mx-4 sm:mx-6 lg:mx-8 mb-4 absolute bottom-8 sm:bottom-10 lg:bottom-12 left-0 right-0'>
              <h1 className='text-sm sm:text-base lg:text-xl font-normal leading-relaxed'>
                “ At Floka, we merge strategy, creativity, and technology to shape brands that people love. ”
              </h1>
              <h4 className='mt-2 sm:mt-3 lg:mt-4 text-xs sm:text-sm lg:text-base'>
                Merizo H. Yelso  / <span className='text-gray-500'>CEO</span>
              </h4>
            </div>
          </div>
          
          {/* Image with transparent background - positioned absolute - wider */}
          <div className='absolute -top-4 sm:-top-6 lg:-top-8 left-4 sm:left-6 lg:left-10'>
            <img 
              src={ceoimg} 
              alt="CEO" 
              className="w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full object-cover bg-transparent animate-float"
            />
          </div>
          
          {/* bedgh image - positioned absolute at left top */}
          <div className='absolute top-4 sm:top-6 lg:top-10 right-2 sm:right-4 lg:right-0'>
            <img src={bedgh} alt="" className="w-20 h-20 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-40 lg:h-40" />
          </div>
        </div>
        
        {/* Right */}
        <div className='flex flex-col gap-4 sm:col-span-2 lg:col-span-3'>
          {/* First card - Follow us */}
          <div className='p-4 sm:p-5 lg:p-6 bg-white rounded-2xl flex-1'>
            <div className='flex flex-col h-full justify-between'>
              <div>
                <h4 className='text-xs font-extralight text-gray-400'>Follow us</h4>
                <h1 className='text-base sm:text-[16px] lg:text-[18px] font-normal text-black mt-1'>
                  For check updates
                </h1>
              </div>
              <div className='mt-4 sm:mt-5 lg:mt-6'>
                <div className='flex flex-col gap-2 sm:gap-3'>
                  <div className='flex gap-2 sm:gap-3 flex-wrap'>
                    <button className='px-3 sm:px-4 lg:px-5 py-1.5 sm:py-2 bg-gray-100 rounded-full text-xs sm:text-sm text-gray-700 hover:bg-gray-200 hover:scale-105 transition-all duration-200'>
                      Dribbble
                    </button>
                    <button className='px-3 sm:px-4 lg:px-5 py-1.5 sm:py-2 bg-gray-100 rounded-full text-xs sm:text-sm text-gray-700 hover:bg-gray-200 hover:scale-105 transition-all duration-200'>
                      Behance
                    </button>
                  </div>
                  <div className='flex gap-2 sm:gap-3 flex-wrap'>
                    <button className='px-3 sm:px-4 lg:px-5 py-1.5 sm:py-2 bg-gray-100 rounded-full text-xs sm:text-sm text-gray-700 hover:bg-gray-200 hover:scale-105 transition-all duration-200'>
                      LinkedIn
                    </button>
                    <button className='px-3 sm:px-4 lg:px-5 py-1.5 sm:py-2 bg-gray-100 rounded-full text-xs sm:text-sm text-gray-700 hover:bg-gray-200 hover:scale-105 transition-all duration-200'>
                      X
                    </button>
                    <button className='px-3 sm:px-4 lg:px-5 py-1.5 sm:py-2 bg-gray-100 rounded-full text-xs sm:text-sm text-gray-700 hover:bg-gray-200 hover:scale-105 transition-all duration-200'>
                      Xing
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Second card */}
          <div className='border-2 rounded-2xl flex-1 p-4 sm:p-5 lg:p-6 bg-white'>
            <div className='flex flex-col h-full justify-between'>
              <div>
                <h4 className='text-xs font-extralight text-gray-400'>Impressions</h4>
              </div>
              <div className='flex flex-col -space-y-0.5 sm:-space-y-1 mt-3 sm:mt-4'>
                <button className='flex justify-between items-center p-1.5 sm:p-2 bg-gray-400 rounded-lg hover:bg-gray-500 transition-all duration-200' style={{ width: '100%' }}>
                  <p className='text-xs sm:text-sm font-medium text-white'>Solutions</p>
                  <p className='text-xs sm:text-sm font-semibold text-white'>100%</p>
                </button>
                
                <button className='flex justify-between items-center p-1.5 sm:p-2 bg-black rounded-lg hover:bg-gray-900 transition-all duration-200' style={{ width: '90%' }}>
                  <p className='text-xs sm:text-sm font-medium text-white'>UI/UX</p>
                  <p className='text-xs sm:text-sm font-semibold text-white'>90%</p>
                </button>
                
                <button className='flex justify-between items-center p-1.5 sm:p-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition-all duration-200' style={{ width: '72%' }}>
                  <p className='text-xs sm:text-sm font-medium text-gray-700'>Branding</p>
                  <p className='text-xs sm:text-sm font-semibold text-gray-800'>72%</p>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Container>
  )
}

export default MainAbout