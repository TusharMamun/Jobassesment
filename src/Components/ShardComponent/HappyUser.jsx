import { FaPlay } from 'react-icons/fa'
import { default as imglog1, default as imglog2, default as imglog3, default as imglog4, default as imglog5, default as imglog6, default as imglog7 } from '../../assets/home-1-icon8.svg'
import heroImg from '../../assets/Sideimg.png'
import Container from '../Container'

const logos = [imglog1, imglog2, imglog3, imglog4, imglog5, imglog6, imglog7]

const HappyUser = () => {
  return (
    <Container>
      <div className='py-8'>

        {/* Header row */}
        <div className='flex justify-between items-center mb-4 w-[90%] mx-auto'>
          <span className='text-xs uppercase tracking-widest text-gray-500'>Happy Users</span>
          <span className='text-xs text-gray-400'>©2025 CASE-THEMES™ STUDIO</span>
        </div>

        {/* Logo grid */}
        <div className='border border-gray-200 rounded-2xl mb-4 w-[90%] mx-auto overflow-hidden'>
          <div className='grid grid-cols-2 sm:grid-cols-4 divide-y divide-gray-200'>

            {/* Row 1 */}
            {logos.slice(0, 4).map((img, i) => (
              <div key={i} className={`flex items-center justify-center px-8 py-10 ${i < 3 ? 'sm:border-r border-gray-200' : ''}`}>
                <img src={img} alt={`logo-${i}`} className='w-32 h-10 object-contain' />
              </div>
            ))}

            {/* Row 2 */}
            {logos.slice(4, 7).map((img, i) => (
              <div key={i} className={`flex items-center justify-center px-8 py-10 ${i < 2 ? 'sm:border-r border-gray-200' : ''}`}>
                <img src={img} alt={`logo-${i + 4}`} className='w-32 h-10 object-contain' />
              </div>
            ))}

            {/* Last cell */}
            <div className='flex flex-col justify-center px-8 py-10'>
              <p className='text-xs uppercase tracking-widest text-gray-400'>Next can be you</p>
              <button className='text-xs uppercase tracking-widest font-bold text-gray-900 mt-1 hover:opacity-60 transition-opacity w-fit'>
                Let's Talk
              </button>
            </div>

          </div>
        </div>

        {/* Image card */}
        <div className='relative rounded-2xl overflow-hidden h-[320px] w-[90%] mx-auto sm:h-[420px] md:h-[500px]'>
          <img src={heroImg} alt="reel" className='w-full h-full object-cover' />
          <div className='absolute bottom-5 left-5'>
            <div className='flex items-center gap-3 bg-white rounded-full px-4 py-2 shadow-md w-fit'>
              <div className='bg-black rounded-full p-2'>
                <FaPlay className='text-white text-xs' />
              </div>
              <span className='text-xs uppercase tracking-widest font-semibold'>Play Reel</span>
            </div>
          </div>
        </div>

      </div>
    </Container>
  )
}

export default HappyUser
