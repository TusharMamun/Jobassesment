
const items = [
  "SEE HOW OUR TEAM COMBINES CREATIVITY, TECHNOLOGY, AND STRATEGY TO BUILD BRANDS PEOPLE LOVE",
  "TRANSFORMING IDEAS INTO EXTRAORDINARY DIGITAL EXPERIENCES THAT DRIVE REAL BUSINESS GROWTH",
  "INNOVATION MEETS EXECUTION - LET'S CREATE SOMETHING AMAZING TOGETHER",
  "STRATEGIC THINKING COMBINED WITH CREATIVE SOLUTIONS LEADS TO CLIENT SUCCESS",
  "WE DON'T JUST BUILD PRODUCTS, WE CREATE MEANINGFUL DIGITAL EXPERIENCES",
  "YOUR VISION MEETS OUR EXPERTISE - A PARTNERSHIP BUILT ON EXCELLENCE",
  "PUSHING BOUNDARIES AND EXCEEDING EXPECTATIONS WITH EVERY PROJECT WE DELIVER",
  "WHERE CREATIVITY MEETS TECHNOLOGY, EXTRAORDINARY RESULTS HAPPEN",
  "DESIGN THINKING PLUS TECHNICAL EXCELLENCE EQUALS MEASURABLE OUTCOMES",
  "AWARD-WINNING SOLUTIONS FOR FORWARD-THINKING BRANDS AROUND THE WORLD"
]

const Marquee = () => {
  return (
    <div className='relative overflow-hidden whitespace-nowrap py-2 sm:py-3 md:py-4'>
      {/* Left fade overlay */}
      <div className='absolute left-0 top-0 h-full w-16 sm:w-24 md:w-48 z-10 pointer-events-none'
        style={{ background: 'linear-gradient(to right, white 40%, transparent)' }} />
      {/* Right fade overlay */}
      <div className='absolute right-0 top-0 h-full w-16 sm:w-24 md:w-48 z-10 pointer-events-none'
        style={{ background: 'linear-gradient(to left, white 40%, transparent)' }} />

      <div className='inline-flex animate-marquee'>
        {[...items, ...items].map((item, i) => (
          <span key={i} className='mx-4 sm:mx-6 md:mx-8 text-xl sm:text-3xl md:text-5xl lg:text-7xl text-black font-normal uppercase tracking-widest'>
            {item}
          </span>
        ))}
      </div>

    
    </div>
  )
}

export default Marquee
