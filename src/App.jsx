import { MotionConfig } from 'framer-motion'
import Lenis from 'lenis'
import { useCallback, useEffect, useRef, useState } from 'react'
import AboutSection from './components/AboutSection'
import AdmissionsContactSection from './components/AdmissionsContactSection'
import CoursesSection from './components/CoursesSection'
import EducatorsSection from './components/EducatorsSection'
import Footer from './components/Footer'
import Hero from './components/Hero'
import LookbookSection from './components/LookbookSection'
import Navbar from './components/Navbar'
import StudentStoriesSection from './components/StudentStoriesSection'
import StudioSection from './components/StudioSection'
import WhatsAppStickyButton from './components/WhatsAppStickyButton'
import { COURSES } from './data/academyConfig'

const OBSERVED_SECTIONS = [
  'home',
  'about',
  'courses',
  'lookbook',
  'student-stories',
  'contact',
]

export default function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [selectedCourse, setSelectedCourse] = useState(COURSES[0].title)
  const [demoRequested, setDemoRequested] = useState(true)
  const [formResetToken, setFormResetToken] = useState(0)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const lenisRef = useRef(null)

  // Enable Lenis smooth scroll ONLY on desktop fine-pointer devices with motion allowed
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    const isDesktopFinePointer = window.matchMedia(
      '(min-width: 1024px) and (pointer: fine)'
    ).matches

    if (prefersReducedMotion || !isDesktopFinePointer) return

    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    lenisRef.current = lenis
    let rafId = 0

    function raf(time) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }

    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // Active section scroll spy
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.05 }
    )

    OBSERVED_SECTIONS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const scrollToTarget = useCallback((selector) => {
    const el = document.querySelector(selector)
    if (!el) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: 0 })
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  const scrollToContact = useCallback(
    (courseTitle = '', requestDemo = true) => {
      if (courseTitle) {
        setSelectedCourse(courseTitle)
        setFormResetToken((token) => token + 1)
      }
      setDemoRequested(requestDemo)
      scrollToTarget('#contact')
    },
    [scrollToTarget]
  )

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#18161B] text-[#F7F6F2]">
        <Navbar
          activeSection={activeSection}
          onNavigate={scrollToTarget}
          onEnquireClick={() => scrollToContact('', true)}
        />

        <main>
          <Hero onNavigate={scrollToTarget} />
          <AboutSection />
          <CoursesSection
            onEnquireCourse={scrollToContact}
            onModalOpenChange={setIsModalOpen}
          />
          <LookbookSection onModalOpenChange={setIsModalOpen} />
          <EducatorsSection />
          <StudentStoriesSection />
          <StudioSection />
          <AdmissionsContactSection
            key={formResetToken}
            course={selectedCourse}
            onCourseChange={setSelectedCourse}
            demoRequested={demoRequested}
            onDemoRequestedChange={setDemoRequested}
          />
        </main>

        <Footer onNavigate={scrollToTarget} />

        {/* Sticky Accessible WhatsApp Enquiry Button */}
        <WhatsAppStickyButton
          selectedCourse={selectedCourse}
          hidden={isModalOpen}
        />
      </div>
    </MotionConfig>
  )
}
