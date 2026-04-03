import React, { useEffect, memo, useMemo } from "react"
import { FileText, Code, ArrowUpRight, Sparkles } from "lucide-react"
import AOS from "aos"
import "aos/dist/aos.css"

const Header = memo(() => (
  <div className="text-center lg:mb-8 mb-2 px-[5%]">
    <h2
      className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] to-[#a855f7]"
      data-aos="zoom-in-up"
    >
      About Me
    </h2>

    <p
      className="mt-2 text-gray-400 max-w-2xl mx-auto text-base sm:text-lg flex items-center justify-center gap-2"
      data-aos="zoom-in-up"
    >
      <Sparkles className="w-5 h-5 text-purple-400" />
      Crafting responsive and interactive web experiences
      <Sparkles className="w-5 h-5 text-purple-400" />
    </p>
  </div>
))

const ProfileImage = memo(() => (
  <div className="flex justify-end items-center sm:p-12 p-0 py-2">
    <div data-aos="fade-up">
      <div className="w-72 h-72 sm:w-80 sm:h-80 rounded-full overflow-hidden shadow-[0_0_40px_rgba(120,119,198,0.3)]">
        <img
          src="/Photo.jpg"
          alt="Zulfa Aulia Hanafi"
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
    </div>
  </div>
))

const AboutPage = () => {
  const { totalProjects, totalCertificates, YearExperience } = useMemo(() => {
    const storedProjects = JSON.parse(localStorage.getItem("projects") || "[]")
    const storedCertificates = JSON.parse(localStorage.getItem("certificates") || "[]")

    const startDate = new Date("2022-01-01")
    const today = new Date()
    const experience = today.getFullYear() - startDate.getFullYear()

    return {
      totalProjects: storedProjects.length,
      totalCertificates: storedCertificates.length,
      YearExperience: experience
    }
  }, [])

  useEffect(() => {
    AOS.init({ once: false })
  }, [])

  const goToProjects = () => {
    const section = document.getElementById("Portofolio")
    section?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <div
      className="h-auto pb-[10%] text-white overflow-hidden px-[5%] lg:px-[10%] mt-10"
      id="About"
    >
      <Header />

      <div className="w-full mx-auto pt-12">
        <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 gap-16 items-center">

          <div className="space-y-6 text-center lg:text-left">

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold" data-aos="fade-right">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] to-[#a855f7]">
                Hello, I'm
              </span>
              <span className="block mt-2 text-gray-200">
                Zulfa Aulia Hanafi
              </span>
            </h2>

            <p
              className="text-base sm:text-lg lg:text-xl text-gray-400 leading-relaxed text-justify"
              data-aos="fade-right"
            >
              I am an Informatics student specializing in Frontend Web Development.
              I build modern, responsive, and user-centered web interfaces using
              React and modern CSS frameworks like Tailwind. I focus on creating
              clean component architectures, smooth user experiences, and visually
              engaging digital products.
            </p>

            <div className="flex flex-col lg:flex-row gap-4">

              <a
                href="/CV-ZULFA.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-lg bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-white font-medium hover:scale-105 transition-all duration-300 flex items-center gap-2 justify-center"
              >
                <FileText className="w-5 h-5" />
                View CV
              </a>

              <button
  onClick={() => {
    const element = document.getElementById("Portofolio");
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  }}
  className="px-6 py-3 rounded-lg border border-[#a855f7]/50 text-[#a855f7] font-medium hover:scale-105 transition-all duration-300 flex items-center gap-2 hover:bg-[#a855f7]/10 justify-center"
>
  <Code className="w-5 h-5" />
  View Projects
</button>
            </div>
          </div>

          <ProfileImage />
        </div>
      </div>
    </div>
  )
}

export default memo(AboutPage)