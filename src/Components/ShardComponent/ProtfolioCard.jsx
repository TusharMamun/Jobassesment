import { FaArrowRight } from 'react-icons/fa';
import firstCard from '../../assets/image50 (3).jpg';
import secondCard from '../../assets/imag60.jpg'; // Add your second image
import cardlog from '../../assets/cardLogoImg.png';
import Container from '../Container';

const Card = ({ imgSrc, imgClass = "w-full", title = "Aldan Branding", year = "2025", category = "Branding, UX" }) => (
  <div className='relative group'>
    <div className='relative overflow-hidden rounded-t-2xl'>
      <img src={imgSrc} alt={title} className={imgClass} />
      <div className='absolute -top-4 -left-30 opacity-0 group-hover:opacity-100 transition-opacity duration-300'>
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
    <div className='bg-white py-4 w-full border-2 mt-2 flex justify-between items-center p-6 rounded-b-2xl'>
      <p className='font-medium text-gray-800'>{title}</p>
      <p className='font-medium text-gray-800'>{year}</p>
    </div>
  </div>
)

const ProtfolioCard = () => {
  // Card data array for individual content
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
    }
  ];

  return (
    <div className='py-12'>
      <Container>
        <div className='grid sm:grid-cols-1 md:grid-cols-2 gap-4 md:gap-6'>
          {cardData.map((card) => (
            <Card 
              key={card.id}
              imgSrc={card.imgSrc}
              title={card.title}
              year={card.year}
              category={card.category}
              imgClass={card.imgClass}
            />
          ))}
        </div>
      </Container>
    </div>
  )
}

export default ProtfolioCard