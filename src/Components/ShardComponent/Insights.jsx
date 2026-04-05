import React from 'react';
import imag1 from '../../assets/Image-.jpg';
import imag2 from '../../assets/image-3.jpg';
import imag3 from '../../assets/imageno-1.jpg';

const Insights = () => {
  return (
    <section className="w-full bg-[#f5f5f2] px-4 py-10 sm:py-12 md:py-14 lg:py-16 md:px-6 lg:px-8">
      <div className="mx-auto max-w-[1180px]">
        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:gap-6 md:grid-cols-2 xl:grid-cols-3">
          {/* Left Column */}
          <div className="flex flex-col gap-3 sm:gap-4">
            <div className="overflow-hidden rounded-[20px]">
              <img
                src={imag1}
                alt="Team presentation"
                className="h-[220px] sm:h-[250px] md:h-[265px] lg:h-[285px] w-full object-cover"
              />
            </div>

            <article className="rounded-[20px] bg-white px-4 sm:px-5 md:px-6 py-4 sm:py-5">
              <div className="mb-2 sm:mb-3 flex items-center gap-3 sm:gap-4 text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.08em] text-black/45">
                <span>WEB3</span>
                <span>NOV 07, 2025</span>
              </div>

              <h3 className="max-w-[255px] text-[15px] sm:text-[16px] md:text-[17px] font-normal leading-[1.45] tracking-[-0.02em] text-[#111]">
                Seamless user interfaces, crafted with intent.
              </h3>
            </article>
          </div>

          {/* Middle Column */}
          <div className="flex flex-col gap-3 sm:gap-4">
            <article className="rounded-[20px] bg-[#0b0b0b] px-4 sm:px-5 md:px-6 py-4 sm:py-5 text-white">
              <div className="mb-2 sm:mb-3 flex items-center gap-3 sm:gap-4 text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.08em] text-white/65">
                <span>WEB3</span>
                <span>NOV 07, 2025</span>
              </div>

              <h3 className="max-w-[255px] text-[15px] sm:text-[16px] md:text-[17px] font-normal leading-[1.45] tracking-[-0.02em] text-white">
                Creative web platforms, designed for growth.
              </h3>
            </article>

            <div className="overflow-hidden rounded-[20px]">
              <img
                src={imag2}
                alt="Creative team meeting"
                className="h-[220px] sm:h-[250px] md:h-[265px] lg:h-[285px] w-full object-cover"
              />
            </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-3 sm:gap-4">
            <div className="overflow-hidden rounded-[20px]">
              <img
                src={imag3}
                alt="Man working at laptop"
                className="h-[220px] sm:h-[250px] md:h-[265px] lg:h-[285px] w-full object-cover"
              />
            </div>

            <article className="rounded-[20px] bg-white px-4 sm:px-5 md:px-6 py-4 sm:py-5">
              <div className="mb-2 sm:mb-3 flex items-center gap-3 sm:gap-4 text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.08em] text-black/45">
                <span>WEB3</span>
                <span>NOV 07, 2025</span>
              </div>

              <h3 className="max-w-[255px] text-[15px] sm:text-[16px] md:text-[17px] font-normal leading-[1.45] tracking-[-0.02em] text-[#111]">
                Immersive virtual journeys, built with precision
              </h3>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Insights;