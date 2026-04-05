import { FaStar } from 'react-icons/fa'
import avatar1 from '../../assets/bannerProfile.jpg'
import avatar3 from '../../assets/bedgh.png'
import avatar2 from '../../assets/CeoImage.png'
import Container from '../Container'

const Stars = () => (
  <div className='flex gap-1'>
    <FaStar className='text-orange-400 text-sm' />
    <FaStar className='text-orange-400 text-sm' />
    <FaStar className='text-orange-400 text-sm' />
    <FaStar className='text-orange-400 text-sm' />
    <FaStar className='text-orange-400 text-sm' />
  </div>
)

const reviewText = '" As we continued to use their tool and found more use cases, our feature requests quickly found their way into their backlog. "'
const tag = '* GREAT DESIGN SOLUTIONS *'

const UserFeedBack = () => {
  return (
    <Container>
      <div className='py-12 sm:py-16'>

  

        {/* Label + divider */}
        <div className='flex items-center gap-4 mb-8'>
          <span className='text-xs uppercase tracking-widest text-gray-500 border border-gray-300 px-3 py-1 rounded-full whitespace-nowrap'>
            User Feedbacks
          </span>
          <div className='flex-1 h-px bg-gray-200' />
        </div>

        {/* Heading */}
  <div className='mb-12 max-w-3xl ml-auto text-start'>
  <h2 className='text-xl sm:text-xl md:text-2xl lg:text-3xl font-semibold leading-tight animate-text-ease-in'>
    Accelerating growth, and unlocking new potential.{' '}
    <span className='inline-flex items-center mx-1 align-middle'>
      <img src={avatar1} alt="a1" className='w-8 h-8 rounded-full object-cover border-2 border-white inline-block' />
      <img src={avatar2} alt="a2" className='w-8 h-8 rounded-full object-cover border-2 border-white -ml-2 inline-block' />
      <img src={avatar3} alt="a3" className='w-8 h-8 rounded-full object-cover border-2 border-white -ml-2 inline-block' />
    </span>{' '}
    Let's build your brand—together.
  </h2>
</div>

        {/* Review cards */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-start'>

          {/* Card 1 — name top, review bottom */}
          <div className='card-col flex flex-col gap-3 cursor-pointer'>
            <div className='top-box border border-gray-200 rounded-2xl px-6 py-5'>
              <div className='box-content'>
                <p className='font-semibold text-sm text-gray-900'>Nicolas K. Ellington</p>
                <p className='text-xs text-gray-400 mt-0.5'>IT Specialist</p>
              </div>
            </div>
            <div className='bottom-box border border-gray-200 rounded-2xl p-6 flex flex-col gap-5'>
              <div className='box-content flex flex-col gap-5'>
                <Stars />
                <p className='text-base sm:text-lg md:text-xl font-normal text-gray-700 leading-relaxed'>{reviewText}</p>
                <p className='tag-text text-xs text-gray-400 tracking-widest pt-6'>{tag}</p>
              </div>
            </div>
          </div>

          {/* Card 2 — review top, name bottom */}
          <div className='card-col flex flex-col gap-3 cursor-pointer'>
            <div className='top-box border border-gray-200 rounded-2xl p-6 flex flex-col gap-5'>
              <div className='box-content flex flex-col gap-5'>
                <Stars />
                <p className='text-base sm:text-lg md:text-xl font-normal text-gray-700 leading-relaxed'>{reviewText}</p>
                <p className='tag-text text-xs text-gray-400 tracking-widest pt-6'>{tag}</p>
              </div>
            </div>
            <div className='bottom-box border border-gray-200 rounded-2xl px-6 py-5'>
              <div className='box-content'>
                <p className='font-semibold text-sm text-gray-900'>Julian T. Beaumont</p>
                <p className='text-xs text-gray-400 mt-0.5'>IT Specialist</p>
              </div>
            </div>
          </div>

          {/* Card 3 — name top, review bottom */}
          <div className='card-col flex flex-col gap-3 cursor-pointer'>
            <div className='top-box border border-gray-200 rounded-2xl px-6 py-5'>
              <div className='box-content'>
                <p className='font-semibold text-sm text-gray-900'>Felipe D. Hawthorne</p>
                <p className='text-xs text-gray-400 mt-0.5'>IT Specialist</p>
              </div>
            </div>
            <div className='bottom-box border border-gray-200 rounded-2xl p-6 flex flex-col gap-5'>
              <div className='box-content flex flex-col gap-5'>
                <Stars />
                <p className='text-base sm:text-lg md:text-xl font-normal text-gray-700 leading-relaxed'>{reviewText}</p>
                <p className='tag-text text-xs text-gray-400 tracking-widest pt-6'>{tag}</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </Container>
  )
}

export default UserFeedBack
