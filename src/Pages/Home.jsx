import React, { useState, useEffect, useCallback, memo } from "react"
import { Github, Linkedin, Mail, ExternalLink, Sparkles } from "lucide-react"
import AOS from 'aos'
import 'aos/dist/aos.css'

/* ================= COMPONENTS ================= */

const StatusBadge = memo(() => (
  <div className="inline-block animate-float" data-aos="zoom-in" data-aos-delay="400">
    <div className="relative group">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-[#6366f1] to-[#a855f7] rounded-full blur opacity-30 group-hover:opacity-50 transition duration-1000"></div>
      <div className="relative px-4 py-2 rounded-full bg-black/40 backdrop-blur-xl border border-white/10">
        <span className="bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-transparent bg-clip-text text-sm font-medium flex items-center">
          <Sparkles className="w-4 h-4 mr-2 text-purple-400" />
          Open to Frontend Opportunities
        </span>
      </div>
    </div>
  </div>
))

const MainTitle = memo(() => (
  <div className="space-y-2" data-aos="fade-up" data-aos-delay="600">
    <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">
      <span className="bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent">
        Frontend
      </span>
      <br />
      <span className="bg-gradient-to-r from-[#6366f1] to-[#a855f7] bg-clip-text text-transparent">
        Web Developer
      </span>
    </h1>
  </div>
))

const TechStack = memo(({ tech }) => (
  <div className="px-4 py-2 hidden sm:block rounded-full bg-white/5 backdrop-blur-sm border border-white/10 text-sm text-gray-300 hover:bg-white/10 transition-colors">
    {tech}
  </div>
))

const CTAButton = memo(({ href, text, icon: Icon }) => (
  <a href={href}>
    <button className="group relative w-[160px]">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-[#4f52c9] to-[#8644c5] rounded-xl opacity-50 blur-md group-hover:opacity-90 transition-all duration-700"></div>
      <div className="relative h-11 bg-[#030014] rounded-lg border border-white/10 overflow-hidden">
        <span className="absolute inset-0 flex items-center justify-center gap-2 text-sm group-hover:gap-3 transition-all duration-300">
          <span className="bg-gradient-to-r from-gray-200 to-white bg-clip-text text-transparent font-medium z-10">
            {text}
          </span>
          <Icon className="w-4 h-4 text-gray-200 transform transition-all duration-300 z-10 group-hover:translate-x-1" />
        </span>
      </div>
    </button>
  </a>
))

const SocialLink = memo(({ icon: Icon, link }) => (
  <a href={link} target="_blank" rel="noopener noreferrer">
    <button className="group relative p-3">
      <div className="absolute inset-0 bg-gradient-to-r from-[#6366f1] to-[#a855f7] rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-300"></div>
      <div className="relative rounded-xl bg-black/50 backdrop-blur-xl p-2 flex items-center justify-center border border-white/10 group-hover:border-white/20 transition-all duration-300">
        <Icon className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
      </div>
    </button>
  </a>
))

/* ================= CONSTANTS ================= */

const TYPING_SPEED = 100
const ERASING_SPEED = 50
const PAUSE_DURATION = 2000

const WORDS = [
  "React Developer",
  "Frontend Web Developer",
  "UI/UX Focused Developer"
]

const TECH_STACK = [
  "React",
  "JavaScript",
  "Tailwind CSS",
  "HTML",
  "CSS",
  "Git"
]

const SOCIAL_LINKS = [
  { icon: Github, link: "https://github.com/USERNAME_KAMU" },
  { icon: Linkedin, link: "https://linkedin.com/in/USERNAME_KAMU" },
  { icon: Mail, link: "mailto:zulfaaulia246@gmail.com" }
]

/* ================= MAIN ================= */

const Home = () => {

  const [text, setText] = useState("")
  const [isTyping, setIsTyping] = useState(true)
  const [wordIndex, setWordIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)

  useEffect(() => {
    AOS.init({ once: true })
  }, [])

  const handleTyping = useCallback(() => {
    if (isTyping) {
      if (charIndex < WORDS[wordIndex].length) {
        setText(prev => prev + WORDS[wordIndex][charIndex])
        setCharIndex(prev => prev + 1)
      } else {
        setTimeout(() => setIsTyping(false), PAUSE_DURATION)
      }
    } else {
      if (charIndex > 0) {
        setText(prev => prev.slice(0, -1))
        setCharIndex(prev => prev - 1)
      } else {
        setWordIndex(prev => (prev + 1) % WORDS.length)
        setIsTyping(true)
      }
    }
  }, [charIndex, isTyping, wordIndex])

  useEffect(() => {
    const timeout = setTimeout(
      handleTyping,
      isTyping ? TYPING_SPEED : ERASING_SPEED
    )
    return () => clearTimeout(timeout)
  }, [handleTyping])

  return (
    <div className="min-h-screen bg-[#030014] overflow-hidden px-[5%] lg:px-[10%]" id="Home">
      <div className="container mx-auto min-h-screen flex items-center">

        <div className="flex flex-col lg:flex-row items-center justify-between w-full gap-16">

          <div className="w-full lg:w-1/2 space-y-8 text-left">

            <StatusBadge />
            <MainTitle />

            <div className="h-8 flex items-center">
              <span className="text-xl md:text-2xl bg-gradient-to-r from-gray-100 to-gray-300 bg-clip-text text-transparent font-light">
                {text}
              </span>
              <span className="w-[3px] h-6 bg-gradient-to-t from-[#6366f1] to-[#a855f7] ml-1 animate-pulse"></span>
            </div>

            <p className="text-base md:text-lg text-gray-400 max-w-xl leading-relaxed font-light">
              Frontend developer passionate about building responsive, 
              modern, and user-friendly web interfaces. I focus on creating 
              clean component architectures, smooth interactions, and visually 
              engaging digital experiences using React and modern CSS frameworks.
            </p>

            <div className="flex flex-wrap gap-3">
              {TECH_STACK.map((tech, index) => (
                <TechStack key={index} tech={tech} />
              ))}
            </div>

            <div className="flex flex-row gap-3">
              <CTAButton href="#Portofolio" text="Projects" icon={ExternalLink} />
              <CTAButton href="#Contact" text="Contact" icon={Mail} />
            </div>

            <div className="hidden sm:flex gap-4">
              {SOCIAL_LINKS.map((social, index) => (
                <SocialLink key={index} {...social} />
              ))}
            </div>

          </div>

          <div className="w-full lg:w-1/2 flex items-center justify-center">
            <img
              src="Animation1.gif"
              alt="Frontend Developer Animation"
              className="w-[85%] object-contain"
            />
          </div>

        </div>

      </div>
    </div>
  )
}

export default memo(Home)