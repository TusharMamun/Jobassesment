import React from "react";
import bannerVidio from "../../assets/bannervideo.mp4";
import Container from "../Container";
import profileimg from '../../assets/bannerProfile.jpg'

const Banner = () => {
  return (
    <div className="relative h-screen w-full">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
      >
        <source src={bannerVidio} type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />

      {/* Content - Positioned at bottom */}
      <div className="absolute bottom-0 left-0 right-0 pb-12 sm:pb-16 md:pb-20 lg:pb-30">
        <Container>
          <div className="flex flex-col lg:flex-row justify-center items-center lg:items-end gap-6 md:gap-8">
            
            {/* Left Side - Text */}
            <div className="flex-1 w-full text-center lg:text-left">
              <div className="flex flex-col items-center lg:items-start">
                <h1 className="text-white text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[180px] font-normal leading-none drop-shadow-lg">
                  Floka
                </h1>
          <h1 className="text-gray-500 text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold lg:ml-52 xl:ml-74  sm:mt-2 drop-shadow-lg opacity-70">
  Studio
</h1>
              </div>
            </div>

            {/* Right Side - Card */}
            <div className="flex-1 w-full flex justify-center lg:justify-end">
              <div className="flex flex-col w-full max-w-sm md:max-w-md">
                {/* Profile Card */}
                <div className="bg-white/90 backdrop-blur-md rounded-xl sm:rounded-2xl shadow-xl p-4 sm:p-5 md:p-6">
                  <div className="flex flex-row items-center gap-3 sm:gap-4 md:gap-6">
                    {/* Image */}
                    <img 
                      className="w-16 h-16 sm:w-20 sm:h-20 md:w-28 md:h-28 lg:w-32 lg:h-32 object-cover border-4 border-gray-100 rounded-lg shadow-md"  
                      src={profileimg} 
                      alt="Almond D. Nelsi" 
                    />
                    
                    {/* Text */}
                    <div className="flex-1">
                      <div className="mb-2 sm:mb-3 md:mb-4">
                        <p className="text-gray-400 text-[10px] sm:text-xs font-semibold uppercase tracking-wider">
                          HEAD OF IDEA
                        </p>
                        <h2 className="text-sm sm:text-base md:text-lg lg:text-xl font-bold text-gray-900">
                          Almond D. Nelsi
                        </h2>
                      </div>

                      <button className="w-full flex items-center justify-start gap-1 sm:gap-2 group">
                        <span className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 flex items-center justify-center text-white bg-gray-900 rounded-full transform transition-transform duration-300 group-hover:rotate-45 text-lg sm:text-xl md:text-2xl">
                          +
                        </span>
                        <span className="text-gray-800 font-semibold tracking-wide text-xs sm:text-sm md:text-base">
                          LET'S TALK
                        </span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Bottom Text */}
                <div className="text-white mt-4 sm:mt-5 md:mt-6 text-center lg:text-left">
                  <p className="text-xs sm:text-xl md:text-base lg:text-2xl font-bold mb-1">
                    No cookie-cutter websites. No fluff.
                  </p>
                  <p className="text-xl sm:text-xl md:text-xl text-white mt-5">
                    Just real tools and smart strategies to grow your business and elevate your brand.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
};

export default Banner;