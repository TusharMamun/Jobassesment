import { useState } from 'react'
import { CiCircleMinus, CiCirclePlus } from 'react-icons/ci'
import avatarImg from '../../assets/bannerProfile.jpg'
import ceoImg from '../../assets/CeoImage.png'
import heroImg from '../../assets/hero.png'

const testimonials = [
  { avatar: avatarImg, quote: '" Great in UI/UX "' },
  { avatar: ceoImg,    quote: '" Best design communicator "' },
  { avatar: avatarImg, quote: '" 10/10 well recommended "' },
  { avatar: ceoImg,    quote: '" Super speedy website designer "' },
  { avatar: avatarImg, quote: '" Absolutely brilliant work "' },
  { avatar: ceoImg,    quote: '" Delivered beyond expectations "' },
]

const services = [
  {
    title: 'User Interface & Experience Design',
    description: 'From brand strategy to immersive digital experiences, we offer end-to-end creative solutions…',
tags: ['BRANDING', 'MAGAZINE', 'PRODUCT']
  },
  {
    title: 'Web Development',
    description: 'We build fast, scalable, and accessible web applications tailored to your business needs.',
    tags: ['REACT', 'NEXT.JS', 'NODE'],
  },
  {
    title: 'Search Engine Optimization',
    description: 'From brand strategy to immersive digital experiences, we offer end-to-end creative solutions.',
    tags: ['BRANDING', 'PRODUCT', 'UX'],
  },
  {
    title: 'Low-Code Development',
    description: 'Rapid delivery of powerful applications using modern low-code platforms without sacrificing quality.',
    tags: ['WEBFLOW', 'FRAMER', 'BUBBLE'],
  },
]

const CompanyExpertiest = () => {
  const [openIndex, setOpenIndex] = useState(2)

  return (
    <>
    <div className='bg-black text-white py-16 sm:py-24'>
      <div className='max-w-5xl mx-auto px-4 sm:px-8'>

        {/* Heading */}
        <div className='text-center mb-12 sm:mb-16'>
          <h1 className='text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold'>Company</h1>
          <h1 className='text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-gray-500'>expertise</h1>
        </div>

        {/* Accordion list */}
        <div className='border-t border-gray-700'>
          {services.map((service, i) => (
            <div key={i} className='border-b border-gray-700'>
              <button
                className='w-full flex items-center gap-4 py-5 text-left group'
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span className='text-gray-400 group-hover:text-white transition-colors duration-200'>
                  {openIndex === i ? <CiCircleMinus size={24} /> : <CiCirclePlus size={24} />}
                </span>
                <span className='text-base sm:text-lg font-light tracking-wide text-gray-300 group-hover:text-white transition-colors duration-200'>
                  {service.title}
                </span>
              </button>

              {/* Expanded content */}
              {openIndex === i && (
                <div className='flex flex-col sm:flex-row gap-6 pb-8 pl-4 sm:pl-10'>
                  <div className='flex-1'>
                    <p className='text-gray-400 text-sm sm:text-base leading-relaxed mb-4'>
                      {service.description}
                    </p>
                    <div className='flex flex-wrap gap-2'>
                      {service.tags.map((tag, t) => (
                        <span key={t} className='border border-gray-600 text-gray-400 text-xs px-3 py-1 rounded-full tracking-widest'>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className='w-full sm:w-40 md:w-48 flex-shrink-0'>
                    <img src={heroImg} alt={service.title} className='w-full h-32 sm:h-40 object-cover rounded-md' />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Hire us button */}
        <div className='mt-10 flex items-center gap-3 group cursor-pointer w-fit'>
          <div className='border border-gray-600 rounded-full p-2 group-hover:border-white transition-colors duration-300'>
            <CiCirclePlus size={18} className='text-gray-400 group-hover:text-white transition-colors duration-300' />
          </div>
          <span className='text-sm tracking-widest uppercase text-gray-400 group-hover:text-white transition-colors duration-300'>
            Hire Us Today
          </span>
        </div>
 
      </div>
        <div className='relative overflow-hidden border-t border-gray-800 py-4 '>
      <div className='inline-flex animate-testimonial-marquee whitespace-nowrap mt-40'>
        {[...testimonials, ...testimonials].map((t, i) => (
          <div key={i} className='inline-flex items-center gap-3 mx-10 sm:mx-16'>
            <img src={t.avatar} alt="reviewer" className='w-8 h-8 rounded-full object-cover flex-shrink-0' />
            <span className='text-gray-400 text-sm sm:text-base italic'>{t.quote}</span>
          </div>
        ))}
      </div>
   
    </div>
    </div>


 
    </>
  )
}

export default CompanyExpertiest
