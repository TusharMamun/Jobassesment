import { useState } from 'react'
import { CiCircleMinus, CiCirclePlus } from 'react-icons/ci'
import accodinImgone from '../../assets/accodinImg2.jpg'
import FaqLeftImage from '../../assets/faqImageLeft.png'
import Container from '../Container'

const faqs = [
  {
    q: 'What is artificial intelligence (AI)?',
    img: accodinImgone,
    answer: 'Explore how we transform ideas into extraordinary digital experiences. Each case study is a testament to our design thinking, strategic approach, and creative execution.',
  },
  {
    q: 'How does AI improve business efficiency?',
    img: accodinImgone,
    answer: 'Explore how we transform ideas into extraordinary digital experiences. Each case study is a testament to our design thinking, strategic approach, and creative execution.',
  },
  {
    q: 'How long does AI implementation take?',
    img: accodinImgone,
    answer: 'Explore how we transform ideas into extraordinary digital experiences. Each case study is a testament to our design thinking, strategic approach, and creative execution.',
  },
  {
    q: 'What industries can benefit from AI?',
    img: accodinImgone,
    answer: 'Explore how we transform ideas into extraordinary digital experiences. Each case study is a testament to our design thinking, strategic approach, and creative execution.',
  },
  {
    q: 'What are the costs of AI solutions?',
    img: accodinImgone,
    answer: 'Explore how we transform ideas into extraordinary digital experiences. Each case study is a testament to our design thinking, strategic approach, and creative execution.',
  },
]

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <Container>
      <div className='py-8 sm:py-12 md:py-16 lg:py-20'>

        {/* Top label + divider */}
        <div className='flex items-center gap-3 sm:gap-4 mb-8 sm:mb-10 md:mb-12'>
          <span className='text-[11px] sm:text-xs uppercase tracking-widest text-gray-500 whitespace-nowrap'>FAQ & Get Answer</span>
          <div className='flex-1 h-px bg-gray-200' />
        </div>

        <div className='flex flex-col lg:flex-row gap-8 sm:gap-10 md:gap-12 lg:gap-16'>

          {/* Left — text + image at bottom */}
          <div className='w-full lg:w-[280px] flex-shrink-0 flex flex-col justify-between gap-6 sm:gap-8 lg:gap-10'>
            <div className='mt-auto'>
              <p className='text-xs sm:text-sm text-gray-500 leading-relaxed mb-1'>
                Don't found anything yet. Feel free to ask anything.{' '}
                <span className='underline font-semibold text-gray-900 cursor-pointer hover:opacity-70 transition-opacity'>
                  Let's Talk
                </span>
              </p>
            </div>
            <img
              src={FaqLeftImage}
              alt="faq"
              className='w-full h-[180px] sm:h-[200px] md:h-[220px] lg:h-[240px] object-cover object-top rounded-2xl'
            />
          </div>

          {/* Right — heading + accordion */}
          <div className='flex-1'>
            <h2 className='text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold leading-tight mb-6 sm:mb-8 md:mb-10'>
              Have more questions?<br className='hidden sm:block' />We've answers.
            </h2>

            <div className='flex flex-col gap-3 sm:gap-4'>
              {faqs.map((faq, i) => (
                <div key={i} className='border border-gray-200 rounded-xl sm:rounded-2xl overflow-hidden'>

                  {/* Question row */}
                  <button
                    className='w-full flex items-center justify-between px-4 sm:px-5 md:px-6 py-4 sm:py-5 text-left hover:bg-gray-50 transition-colors duration-200'
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  >
                    <span className='text-sm sm:text-base font-medium text-gray-900 pr-2'>{faq.q}</span>
                    <div className='bg-black rounded-full p-1 flex-shrink-0 ml-2 sm:ml-4 transition-all duration-200 hover:scale-105'>
                      {openIndex === i
                        ? <CiCircleMinus size={14} className='text-white sm:size-4' />
                        : <CiCirclePlus size={14} className='text-white sm:size-4' />
                      }
                    </div>
                  </button>

                  {/* Expanded content */}
                  {openIndex === i && faq.answer && (
                    <div className='flex flex-col sm:flex-row gap-4 sm:gap-5 px-4 sm:px-5 md:px-6 pb-4 sm:pb-5 md:pb-6 pt-0 sm:pt-0 border-t border-gray-100'>
                      {faq.img && (
                        <img
                          src={faq.img}
                          alt="visual"
                          className='w-full sm:w-[140px] md:w-[160px] h-[140px] sm:h-[120px] md:h-[120px] object-cover rounded-xl flex-shrink-0'
                        />
                      )}
                      <div className='flex flex-col gap-3 sm:gap-4 flex-1'>
                        <p className='text-xs sm:text-sm text-gray-500 leading-relaxed'>{faq.answer}</p>
                        <button className='flex items-center gap-2 group w-fit'>
                          <div className='bg-black rounded-full p-1.5 group-hover:scale-110 transition-all duration-200'>
                            <CiCirclePlus size={12} className='text-white sm:size-3.5' />
                          </div>
                          <span className='text-[10px] sm:text-xs uppercase tracking-widest font-semibold'>Get In Touch</span>
                        </button>
                      </div>
                    </div>
                  )}

                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </Container>
  )
}

export default Faq