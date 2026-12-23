import { Link } from 'react-router-dom'
import jollof from '../../assets/images/jollof.webp'
import suya from '../../assets/images/suya.webp'
import dodo from '../../assets/images/dodo.webp'
import { btn } from '../ui'

const shadow = '[filter:drop-shadow(0_28px_30px_rgba(33,31,32,.45))]'

export default function Featured() {
  return (
    <section id="featured" className="relative -mt-[var(--rad)] flex flex-col overflow-hidden rounded-t-[var(--rad)] bg-cream px-5 pb-[calc(var(--rad)+24px)] pt-[clamp(70px,9vw,120px)] lg:min-h-[92svh] lg:flex-row lg:items-center lg:px-14 lg:pb-[calc(var(--rad)+70px)]">
      <div aria-hidden className="absolute bottom-[-10vw] right-[-30vw] aspect-square w-[130vw] rounded-full bg-chartreuse lg:bottom-auto lg:right-[-8vw] lg:top-1/2 lg:w-[min(80vw,100svh)] lg:-translate-y-1/2" />
      <div className="relative z-[3] lg:max-w-[min(520px,46vw)]">
        <h2 className="my-4 text-[clamp(1.8rem,8vw,2.4rem)] leading-[1.08] lg:text-[clamp(2.4rem,5vw,4rem)]">The Sunday Spread.</h2>
        <p className="mb-7 max-w-[36ch]">Jollof, suya and sweet dodo, packed for the table. Made for sharing, best eaten together.</p>
        <Link to="/dish/the-sunday-spread" className={`${btn.base} ${btn.dark}`}>ORDER THE SPREAD <span aria-hidden>↗</span></Link>
      </div>
      <div aria-hidden className="relative z-[2] -mx-[10vw] mt-5 aspect-square w-[120vw] flex-none lg:absolute lg:right-[-6vw] lg:top-1/2 lg:mx-0 lg:mt-0 lg:w-[min(72vw,78svh)] lg:-translate-y-1/2">
        <img src={jollof} alt="" className={`absolute left-0 top-[22%] w-[60%] -rotate-[8deg] ${shadow}`} />
        <img src={suya} alt="" className={`absolute right-0 top-0 w-[52%] rotate-[20deg] ${shadow}`} />
        <img src={dodo} alt="" className={`absolute bottom-0 right-[12%] w-[44%] -rotate-[14deg] ${shadow}`} />
      </div>
    </section>
  )
}
