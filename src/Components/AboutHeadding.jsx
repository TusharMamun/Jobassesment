import { useState } from 'react';
import Container from './Container';
import CircularText from './ShardComponent/CircularText';

const AboutHeading = () => {
  const [isHovered, setIsHovered] = useState(false);

  // Image URL - replace with your actual image


  return (
    <>
      <Container>
        <div className='flex flex-col lg:flex-row justify-between items-center gap-8 lg:gap-12'>
          
          {/* Left Side - Circular Text and Subtitle */}
          <div className='flex-1 mt-12'>
            {/* Circular Text Component */}
            <div 
              className="relative inline-flex items-center justify-center mb-6"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <CircularText
                text="WANT IT TO SOUND PLAYFUL, LUXURIOUS, OR MORE • WANT IT TO SOUND PLAYFUL, LUXURIOUS, OR MORE •"
                onHover="speedUp"
                spinDuration={20}
                className="custom-class"
              >
                {/* Image inside CircularText as children */}
                <img 
              src='favicon.svg'
                  alt="Profile"
                  className={`
                    w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 
                    rounded-full object-cover 
                    border-4 border-white shadow-xl
                    transition-all duration-500
                    ${isHovered ? 'scale-110 rotate-12' : 'scale-100 rotate-0'}
                  `}
                />
              </CircularText>
              
              {/* Pulse Effect Ring - Now inside CircularText */}
              {isHovered && (
                <div className={`
                  absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2
                  w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 
                  rounded-full border-2 border-blue-500
                  animate-ping
                `} />
              )}
            </div>
            
            {/* Subtitle */}
            <div className='w-full lg:w-2/4'>
              <h2 className='text-base sm:text-lg md:text-xl font-semibold text-gray-500 leading-relaxed'>
                We design every project with long-term success in mind.
              </h2>
            </div>
          </div>
          
          {/* Right Side - Main Heading */}
          <div className='flex-1'>
            <h1 className='text-2xl sm:text-4xl md:text-3xl lg:text-4xl font-medium text-start leading-relaxed'>
              Our approach is straightforward— prioritizing functionality, speed, and clarity for solutions.
            </h1>
          </div>
          
        </div>
      </Container>
    </>
  )
}

export default AboutHeading