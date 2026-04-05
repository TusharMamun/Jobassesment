import { useState } from 'react'
import { CiCirclePlus } from 'react-icons/ci'
import { FaFacebookF, FaLinkedinIn, FaTwitter } from 'react-icons/fa'
import leftsiteImage from '../assets/leftSideImage.png'
import PersonOne from '../assets/Persn1.png'
import PersonTwo from '../assets/Person2.png'
import PersonThree from '../assets/Person3.png'
import PersonFour from '../assets/person4.png'
import Container from './Container'

const tabs = ['Design Team', 'Development Team']

const members = [
  { name: 'Nicolas K. Ellington', role: 'Founder',     img: PersonOne },
  { name: 'Carlos E. Ashcroft',   role: 'CEO',         img: PersonTwo },
  { name: 'Leonardo F. Ashton',   role: 'UX Designer', img: PersonThree },
  { name: 'Ricardo P. Winslow',   role: 'UI Designer', img: PersonFour },
]

const MemberCard = ({ member }) => (
  <div className='bg-white rounded-2xl p-3'>
    <img
      src={member.img}
      alt={member.name}
      className='w-full h-[220px] sm:h-[260px] object-cover object-top rounded-xl mb-4'
    />
    <p className='font-semibold text-sm text-gray-900 px-1'>{member.name}</p>
    <p className='text-xs uppercase tracking-widest text-gray-400 mt-0.5 mb-4 px-1'>{member.role}</p>
    <div className='flex gap-2 px-1'>
      <div className='border border-gray-200 rounded-lg p-2 cursor-pointer hover:bg-black hover:border-black hover:text-white transition-all duration-200'>
        <FaFacebookF className='text-xs' />
      </div>
      <div className='border border-gray-200 rounded-lg p-2 cursor-pointer hover:bg-black hover:border-black hover:text-white transition-all duration-200'>
        <FaTwitter className='text-xs' />
      </div>
      <div className='border border-gray-200 rounded-lg p-2 cursor-pointer hover:bg-black hover:border-black hover:text-white transition-all duration-200'>
        <FaLinkedinIn className='text-xs' />
      </div>
    </div>
  </div>
)

const TeamMamber = () => {
  const [activeTab, setActiveTab] = useState(0)

  return (
    <Container>
      <div className='py-12 sm:py-16 p-20'>
        <div className='flex flex-col lg:flex-row gap-10 lg:gap-16'>

          {/* Left */}
          <div className='flex-1 flex flex-col justify-between gap-8'>
            <div>
              <p className='text-xs uppercase tracking-widest text-gray-400 mb-3'>Our Avengers</p>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-semibold leading-tight mb-6'>
                Meet with our team member
              </h2>

              {/* Tabs */}
              <div className='flex gap-6 border-b border-gray-200 mb-5'>
                {tabs.map((tab, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveTab(i)}
                    className={`text-xs uppercase tracking-widest pb-2 transition-colors duration-200 ${
                      activeTab === i
                        ? 'border-b-2 border-black text-black font-semibold'
                        : 'text-gray-400'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <p className='text-sm text-gray-500 leading-relaxed max-w-sm'>
                What began over coffee-fueled brainstorming sessions has grown into a thriving digital agency dedicated to helping brands stand out.
              </p>

              <button className='flex items-center gap-3 mt-6 group w-fit'>
                <div className='bg-black rounded-full p-2 group-hover:scale-110 transition-transform duration-200'>
                  <CiCirclePlus size={18} className='text-white' />
                </div>
                <span className='text-xs uppercase tracking-widest font-semibold'>Join With Us</span>
              </button>
            </div>

            {/* Bottom image */}
            <img
              src={leftsiteImage}
              alt="team"
              className='w-full h-[200px] sm:h-[240px] object-cover rounded-2xl'
            />
          </div>

          {/* Right — 2x2 grid */}
          <div className='flex-1 grid grid-cols-2 gap-4'>
            <MemberCard member={members[0]} />
            <MemberCard member={members[1]} />
            <MemberCard member={members[2]} />
            <MemberCard member={members[3]} />
          </div>

        </div>
      </div>
    </Container>
  )
}

export default TeamMamber
