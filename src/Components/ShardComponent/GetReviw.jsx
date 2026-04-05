import logo from '../../assets/image225.png'
import sideImg from '../../assets/Sideimg.png'
import Container from '../Container'

const awards = [
  { title: 'Best Designer Awards', org: 'Awwwards',   year: '2025' },
  { title: 'Peaky UI Designer',    org: 'Google',     year: '2024' },
  { title: 'Great In UX',          org: 'Apple',      year: '2023' },
  { title: 'Best Website Pick',    org: 'Microsoft',  year: '2022' },
  { title: 'Nelson UI/UX Designer',org: 'Samsung',    year: '2021' },
]

const GetReviw = () => {
  return (
    <Container>
      <div className='py-16 sm:py-24'>

        {/* Trophy logo — centered top */}
        <div className='flex justify-center mb-10'>
          <img src={logo} alt="award logo" className='w-20 h-20 object-contain opacity-30' />
        </div>

        {/* Two column layout */}
        <div className='flex flex-col lg:flex-row gap-12 lg:gap-16 items-start justify-center'>

          {/* Left — image + label */}
          <div className='flex-1 flex flex-col items-center lg:items-end'>
            <img
              src={sideImg}
              alt="team"
              className='w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[450px] h-[280px] sm:h-[360px] lg:h-[450px] object-cover rounded-2xl'
            />
            <p className='text-xs uppercase tracking-widest text-gray-400 mt-3 self-start lg:self-auto'>Get Rewards</p>
          </div>

          {/* Right — heading + awards list */}
          <div className='flex-1'>
            <h2 className='text-xl sm:text-2xl md:text-3xl font-semibold leading-tight mb-8'>
              Driven by passion and grounded in expertise, our team turns bold ideas into reality, leading the way in creative innovation.
            </h2>

            {/* Awards table */}
            <div className='flex flex-col divide-y divide-gray-200'>
              {awards.map((a, i) => (
                <div key={i} className='flex items-center justify-between py-4 gap-2 cursor-pointer transition-transform duration-300 hover:scale-105 hover:translate-x-2'>
                  <span className='text-xs uppercase tracking-widest font-semibold text-gray-800 flex-1'>{a.title}</span>
                  <span className='text-xs uppercase tracking-widest text-gray-400 flex-1 text-center hidden sm:block'>{a.org}</span>
                  <span className='text-xs uppercase tracking-widest text-gray-400 text-right'>{a.year}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </Container>
  )
}

export default GetReviw
