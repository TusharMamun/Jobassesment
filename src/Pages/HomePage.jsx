import AboutHeadding from '@/Components/AboutHeadding'
import Banner from '@/Components/ShardComponent/Banner'
import CompanyExpertiest from '@/Components/ShardComponent/CompanyExpertiest'
import DeleveryResult from '@/Components/ShardComponent/DeleveryResult'
import Faq from '@/Components/ShardComponent/Faq'
import GetIntoTuch from '@/Components/ShardComponent/GetIntoTuch'
import GetReviw from '@/Components/ShardComponent/GetReviw'
import HappyUser from '@/Components/ShardComponent/HappyUser'
import Insights from '@/Components/ShardComponent/Insights'
import MainAbout from '@/Components/ShardComponent/MainAbout'
import Marqurey from '@/Components/ShardComponent/Marqurey'
import Protfolio from '@/Components/ShardComponent/Protfolio'
import ProtfolioCard from '@/Components/ShardComponent/protfolioCard'
import UserFeedBack from '@/Components/ShardComponent/UserFeedBack'
import WorldWork from '@/Components/ShardComponent/WorldWork'
import TeamMamber from '@/Components/TeamMamber'

const HomePage = () => {
  return (
    <div>
<Banner/>
<div className='mt-12'>
<AboutHeadding/>
</div>
<div className='my-10'>
  <MainAbout/>
</div>
<div className='my-30'>
  <Marqurey></Marqurey>
</div>
<div>
  <Protfolio/>
  <ProtfolioCard/>
</div>
<div>
  <WorldWork></WorldWork>
</div>
<div>
  <CompanyExpertiest></CompanyExpertiest>
</div>
<div>
  <DeleveryResult/>
</div>
<div>
  <HappyUser/>
</div>
<div>
  <UserFeedBack/>
</div>
<div>
  <GetIntoTuch/>
</div>
<div>
  <GetReviw/>
</div>
<div>
  <TeamMamber/>
</div>
<div>
  <Faq/>
</div>
<div>
  <Insights/>
</div>
    </div>
  )
}

export default HomePage