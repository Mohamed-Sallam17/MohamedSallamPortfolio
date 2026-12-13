import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import 'swiper/css';
gsap.registerPlugin(ScrollTrigger)
import htmlIcon from '/public/assets/skills-icons/html-icon.png'
import cssIcon from '/public/assets/skills-icons/css-icon.png'
import jsIcon from '/public/assets/skills-icons/js-icon.png'
import reactIcon from '/public/assets/skills-icons/react-icon.png'
import nextIcon from '/public/assets/skills-icons/next-icon.png'
import tsIcon from '/public/assets/skills-icons/ts-icon.png'
import tailwindIcon from '/public/assets/skills-icons/tailwind-icon.png'
import wordpressIcon from '/public/assets/skills-icons/wordpress-icon.png'
import woocommerceIcon from '/public/assets/skills-icons/woocommerce-icon.png'
import gitIcon from '/public/assets/skills-icons/git-icon.png'


const skillsIcons = [
    {
        src: htmlIcon,
        alt : "HTML icon",
        label : "HTML"
    },
    {
        src: cssIcon,
        alt : "CSS icon",
        label : "CSS"
    },
    {
        src: jsIcon,
        alt : "JavaScript icon",
        label : "JavaScript"
    },
    {
        src: reactIcon,
        alt : "React icon",
        label : "React"
    },
    {
        src: nextIcon,
        alt : "Next.js icon",
        label : "Next.js"
    },
    {
        src: tsIcon,
        alt : "TypeScript icon",
        label : "TypeScript"
    },
    {
        src: tailwindIcon,
        alt : "Tailwind CSS icon",
        label : "Tailwind CSS"
    },
    {
        src: gitIcon,
        alt : "Git icon",
        label : "Git"
    },
    {
        src: wordpressIcon,
        alt : "WordPress icon",
        label : "WordPress"
    },
    {
        src: woocommerceIcon,
        alt : "WooCommerce icon",
        label : "WooCommerce"
    }
]
function About() {
  const textRef = useRef(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !textRef.current) return
    const chars = textRef.current.querySelectorAll('.about-char')
    const tween = gsap.fromTo(chars, { opacity: 0.15 }, {
      opacity: 1, stagger: 0.012, ease: 'none',
      scrollTrigger: { trigger: textRef.current, start: 'top 82%', end: 'bottom 35%', scrub: true },
    })
    return () => { tween.scrollTrigger?.kill(); tween.kill() }
  }, [])
  const aboutText = "I'm Mohamed Sallam, a frontend and e-commerce developer with 3+ years of experience building stores and websites on Salla, Zid, Shopify, WooCommerce and WordPress, plus custom React and Next.js experiences. Let's build something incredible together!"

  return (
    <section className="about" id="about" data-reveal>
        <div className="container mt-8">
            <div className='flex justify-center items-center flex-col' data-aos="fade-up">
                <div className="about-content w-full mx-auto text-center">
                    <span className="uppercase text-sm lg:text-lg text-(--primary) mb-4">about me</span>
                    <h2 data-split className='hero-heading text-[clamp(3rem,12vw,160px)] font-black uppercase leading-none tracking-tight mb-8'>About me</h2>
                    <p ref={textRef} className='mx-auto max-w-[640px] text-[clamp(1.05rem,2vw,1.4rem)] font-medium leading-relaxed text-[#E8D9D9]'>
                        {aboutText.split('').map((ch, i) => <span key={i} className='about-char'>{ch}</span>)}
                    </p>
                    <div className="flex flex-wrap justify-center gap-2 mt-6">
                        {['Salla', 'Zid', 'Shopify', 'WooCommerce', 'WordPress', 'Elementor', 'ACF'].map((skill) => (
                            <span key={skill} className="inline-block px-4 py-2 bg-(--surface) border border-(--border) text-(--primary) rounded-3xl text-sm">{skill}</span>
                        ))}
                    </div>
                </div>
                <div className="dot-shape w-full text-center flex justify-center items-center my-8 relative">
                    <span className='line w-full h-px inline-block'></span>
                    <span className='dot inline-block w-[20px] h-[20px] rounded-[50%] bg-[var(--primary)]'></span>
                </div>
                <div className="skills text-center w-full mt-8" id='skills' data-aos="fade-up">
                    <span className="uppercase text-sm lg:text-lg text-(--primary) mb-4">my skills</span>
                    <h2 data-split className='text-xl md:text-2xl lg:text-4xl mb-8'> Technologies I <span className="text-(--primary)" > Work With </span></h2>
                    <div className="skills-icons">
                        <div className="marquee overflow-x-hidden relative">
                            <div className="marquee-track flex w-max gap-4 md:gap-8 lg:gap-15">
                                {
                                [...skillsIcons,...skillsIcons,...skillsIcons,...skillsIcons,...skillsIcons,...skillsIcons].map((icon,index)=>(
                                    <div className="marquee-item p-2 rounded-xl border-2 border-(--border) bg-(--surface) w-[76px] h-[76px] md:w-[104px] md:h-[104px] flex flex-col gap-1 justify-center items-center" key={index}>
                                        <img src={icon.src} alt={icon.alt} loading="lazy" decoding="async" className="w-8 h-8 md:w-10 md:h-10 object-contain"/><span className="text-[11px] md:text-xs text-(--text-muted)">{icon.label}</span>
                                    </div>
                                ))
                                }
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default About
