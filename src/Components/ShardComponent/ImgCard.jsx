import BounceCards from './BounceCards'

const images = [
  "https://picsum.photos/400/400?grayscale",
  "https://picsum.photos/500/500?grayscale",
  "https://picsum.photos/600/600?grayscale",
  "https://picsum.photos/700/700?grayscale",
  "https://picsum.photos/300/300?grayscale"
]

const transformStyles = [
  "rotate(5deg) translate(-150px)",
  "rotate(0deg) translate(-70px)",
  "rotate(-5deg)",
  "rotate(5deg) translate(70px)",
  "rotate(-5deg) translate(150px)"
]

const ImgCard = () => {
  return (
    <div className='flex items-center justify-center'>
      <BounceCards
        className="custom-bounceCards"
        images={images}
        containerWidth={280}
        containerHeight={130}
        animationDelay={1}
        animationStagger={0.08}
        easeType="elastic.out(1, 0.5)"
        transformStyles={[
          "rotate(5deg) translate(-80px)",
          "rotate(0deg) translate(-38px)",
          "rotate(-5deg)",
          "rotate(5deg) translate(38px)",
          "rotate(-5deg) translate(80px)"
        ]}
        enableHover={false}
      />
    </div>
  )
}

export default ImgCard
