import { CiCirclePlus, CiHeadphones, CiLocationOn } from 'react-icons/ci'
import bgimg from '../../assets/getIntoTuchBanner.jpg'

const GetIntoTuch = () => {
  return (
    <div
      className='relative w-full min-h-screen bg-cover bg-center bg-no-repeat'
      style={{ backgroundImage: `url(${bgimg})` }}
    >
      {/* dark overlay */}
      <div className='absolute inset-0 bg-black/70' />

      {/* content */}
      <div className='relative z-10 max-w-7xl mx-auto px-6 sm:px-10 py-20 min-h-screen flex flex-col lg:flex-row gap-12 lg:gap-16 items-center justify-center'>

        {/* Left */}
        <div className='flex-1 text-white'>
          <p className='text-xs uppercase tracking-widest text-gray-400 mb-4'>Get In Touch</p>
          <h2 className='text-xl sm:text-2xl md:text-3xl font-semibold leading-tight mb-12'>
            Tell us about your project —whether it's a website, SEO, or marketing.
          </h2>

          {/* Contact info */}
          <div className='flex flex-col sm:flex-row gap-8'>
            <div>
              <div className='flex items-center gap-2 text-gray-400 text-xs uppercase tracking-widest mb-2'>
                <CiHeadphones size={16} />
                <span>Talk To Us</span>
              </div>
              <p className='text-sm text-gray-300'>Work and general inquiries</p>
              <p className='text-sm text-gray-300'>+123 456 789 00</p>
            </div>
            <div>
              <div className='flex items-center gap-2 text-gray-400 text-xs uppercase tracking-widest mb-2'>
                <CiLocationOn size={16} />
                <span>Post Address</span>
              </div>
              <p className='text-sm text-gray-300'>541 Melville Ave, Palo Alto, CA</p>
              <p className='text-sm text-gray-300'>94301, United States</p>
            </div>
          </div>
        </div>

        {/* Right — form card */}
        <div className='w-full lg:w-[560px] bg-white rounded-2xl p-10 flex flex-col gap-5'>
          <h3 className='text-lg font-semibold text-gray-900'>Have a project in mind?</h3>

          {/* Name + Email */}
          <div className='flex flex-col sm:flex-row gap-3'>
            <input
              type='text'
              placeholder='YOUR NAME'
              className='flex-1 border border-gray-200 rounded-lg px-4 py-3 text-xs uppercase tracking-widest text-gray-500 outline-none focus:border-gray-400'
            />
            <input
              type='email'
              placeholder='BUSINESS EMAIL'
              className='flex-1 border border-gray-200 rounded-lg px-4 py-3 text-xs uppercase tracking-widest text-gray-500 outline-none focus:border-gray-400'
            />
          </div>

          {/* Budget + Service */}
          <div className='flex flex-col sm:flex-row gap-3'>
            <div className='flex-1 flex flex-col gap-1'>
              <label className='text-xs uppercase tracking-widest text-gray-500'>Budget</label>
              <select className='border border-gray-200 rounded-lg px-4 py-3 text-xs uppercase tracking-widest text-gray-500 outline-none focus:border-gray-400 appearance-none'>
                <option>$1000 - $5000</option>
                <option>$5000 - $10000</option>
                <option>$10000+</option>
              </select>
            </div>
            <div className='flex-1 flex flex-col gap-1'>
              <label className='text-xs uppercase tracking-widest text-gray-500'>Service</label>
              <select className='border border-gray-200 rounded-lg px-4 py-3 text-xs uppercase tracking-widest text-gray-500 outline-none focus:border-gray-400 appearance-none'>
                <option>Consultancy</option>
                <option>Web Design</option>
                <option>Development</option>
                <option>SEO</option>
              </select>
            </div>
          </div>

          {/* Message */}
          <textarea
            placeholder='MESSAGE'
            rows={4}
            className='border border-gray-200 rounded-lg px-4 py-3 text-xs uppercase tracking-widest text-gray-500 outline-none focus:border-gray-400 resize-none'
          />

          {/* Submit */}
          <button className='flex items-center gap-3 group w-fit'>
            <div className='bg-black rounded-full p-2 group-hover:scale-110 transition-transform duration-200'>
              <CiCirclePlus size={18} className='text-white' />
            </div>
            <span className='text-xs uppercase tracking-widest font-semibold'>Let's Talk</span>
          </button>
        </div>

      </div>
    </div>
  )
}

export default GetIntoTuch
