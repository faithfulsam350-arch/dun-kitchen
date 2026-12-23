import Hero from '../components/home/Hero'
import Idea from '../components/home/Idea'
import Menu from '../components/home/Menu'
import Featured from '../components/home/Featured'
import Story from '../components/home/Story'
import Catering from '../components/home/Catering'
import HowItWorks from '../components/home/HowItWorks'
import { Delivery, Faq, FinalCta, Reviews } from '../components/home/Info'

export default function Home() {
  return (
    <>
      <Hero />
      <Idea />
      <Menu />
      <Featured />
      <Story />
      <Catering />
      <HowItWorks />
      <Delivery />
      <Faq />
      <Reviews />
      <FinalCta />
    </>
  )
}
