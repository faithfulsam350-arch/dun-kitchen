import cook from '../../assets/images/cook.webp'

export default function Story() {
  return (
    <section id="story" className="relative -mt-[var(--rad)] flex flex-col overflow-hidden rounded-t-[var(--rad)] bg-aubergine text-cream lg:min-h-[80svh] lg:flex-row lg:items-center lg:px-14">
      <img
        src={cook} alt="A cook stirring a pot of party jollof over a flame" loading="lazy"
        className="h-[50svh] w-full object-cover object-[25%_50%] lg:absolute lg:inset-0 lg:h-full lg:animate-kb"
      />
      <div aria-hidden className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(48,32,47,.1)_0%,rgba(48,32,47,.72)_52%,rgba(48,32,47,.94)_100%)] lg:block" />
      <div className="relative z-[2] px-5 pb-[calc(var(--rad)+30px)] pt-8 lg:ml-[50%] lg:max-w-[560px] lg:px-0 lg:py-[100px]">
        <span className="text-[.82rem] font-bold tracking-[.16em] text-chartreuse">FROM THE KITCHEN</span>
        <h2 className="my-4 text-[clamp(1.8rem,8vw,2.4rem)] leading-[1.08] lg:text-[clamp(2rem,3.8vw,3.2rem)]">Slow-cooked.<br />Fast to your door.</h2>
        <p className="mb-5 max-w-[40ch] text-[#e3dacb]">Real flavour takes patience. We bring the patience, you bring the appetite.</p>
        <p className="mt-8 max-w-[24ch] font-display text-[1.3rem] font-extrabold leading-tight text-chartreuse">Made properly, so there’s nothing to explain.</p>
      </div>
    </section>
  )
}
