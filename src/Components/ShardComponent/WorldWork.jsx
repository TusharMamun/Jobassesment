import { CiCirclePlus } from "react-icons/ci";
import Container from '../Container';

const WorldWork = () => {
  return (
    <Container className='mt-6'>
      <div className='flex items-center justify-center my-5 gap-2 group cursor-pointer w-fit mx-auto'>
        <div className='transition-transform duration-300 group-hover:rotate-90 group-hover:scale-110'>
          <CiCirclePlus size={40} className='text-gray-800 group-hover:text-black transition-colors duration-300' />
        </div>
        <p className='text-2xl font-bold relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-black after:transition-all after:duration-300 group-hover:after:w-full'>
          More Work
        </p>
      </div>
    </Container>
  )
}

export default WorldWork
