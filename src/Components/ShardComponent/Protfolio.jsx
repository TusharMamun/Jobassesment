import { FaArrowRight } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import firstCard from '../../assets/cardimg.webp';
import secondCard from '../../assets/image44.jpg';
import thirdCard from '../../assets/thrdCard.jpg';
import cardlog from '../../assets/cardLogoImg.png';
import Container from '../Container';

const Card = ({ imgSrc, imgClass = "w-full", title = "Aldan Branding", year = "2025", category = "Branding, UX" }) => (
  <motion.div 
    className='relative group'
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.5 }}
  >
    <div className='relative overflow-hidden'>
      <img src={imgSrc} alt="background" className={imgClass} />
      <div className='absolute -top-4 -left-30'>
        <img src={cardlog} alt="logo" className="w-96 h-full object-contain" />
      </div>
      {/* hidden by default, show on hover */}
      <div className='absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300'>
        <h1 className='text-white font-bold text-lg'>{category}</h1>
      </div>
      <div className='absolute top-4 right-4 p-3 bg-white/20 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300'>
        <FaArrowRight className='text-white text-xl -rotate-20' />
      </div>
    </div>
    <div className='bg-white py-4 w-full border-2 mt-2 flex justify-between items-center p-6'>
      <p className='font-medium text-gray-800'>{title}</p>
      <p className='font-medium text-gray-800'>{year}</p>
    </div>
  </motion.div>
)

const Protfolio = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  // Card data array
  const cardData = [
    {
      id: 1,
      imgSrc: firstCard,
      title: "Aldan Branding",
      year: "2025",
      category: "Branding, UX",
      imgClass: "w-full h-[300px] object-cover"
    },
    {
      id: 2,
      imgSrc: secondCard,
      title: "Creative Agency",
      year: "2024",
      category: "Web Design, Development",
      imgClass: "w-full h-[300px] object-cover"
    },
    {
      id: 3,
      imgSrc: thirdCard,
      title: "Digital Studio",
      year: "2024",
      category: "UI/UX, Branding",
      imgClass: "w-full h-[400px] object-cover"
    }
  ];

  return (
    <div>
      <Container>
        <div>
          <h1 className='border-b-[1px] border-gray-300 uppercase text-xl font-normal'>
            portfolio
          </h1>
        </div>

        {/* Animated div with Framer Motion - Fixed */}
        <motion.div 
          className='flex justify-center my-8'
          initial={{ opacity: 0, y: 50 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{
            duration: 0.6,
            ease: "easeOut",
            delay: 0.2
          }}
        >
          <motion.h1 
            className='text-4xl font-semibold text-start'
            initial={{ opacity: 0, x: -30 }}
            animate={isLoaded ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{
              duration: 0.5,
              ease: "easeOut",
              delay: 0.3
            }}
          >
            Strategy to build powerful <br /> digital solutions.
          </motion.h1>
        </motion.div>

        <div className='grid grid-cols-1 md:grid-cols-2 justify-center items-center gap-3'>
          <Card 
            imgSrc={cardData[0].imgSrc}
            title={cardData[0].title}
            year={cardData[0].year}
            category={cardData[0].category}
            imgClass={cardData[0].imgClass}
          />
          <Card 
            imgSrc={cardData[1].imgSrc}
            title={cardData[1].title}
            year={cardData[1].year}
            category={cardData[1].category}
            imgClass={cardData[1].imgClass}
          />
        </div>

        {/* last div */}
        <motion.div 
          className='w-full mx-auto my-3'
          initial={{ opacity: 0, y: 50 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Card 
            imgSrc={cardData[2].imgSrc}
            title={cardData[2].title}
            year={cardData[2].year}
            category={cardData[2].category}
            imgClass={cardData[2].imgClass}
          />
        </motion.div>
      </Container>
    </div>
  )
}

export default Protfolio