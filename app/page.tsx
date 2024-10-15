"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { useState } from "react"

export default function HomePage() {
  const [showCertificate, setShowCertificate] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with signature */}
      <header className="pt-8 pl-8 md:pt-12 md:pl-16">
        <div className="text-2xl md:text-3xl font-light text-gray-600 italic">Chris Shan D' Rozario</div>
      </header>

      {/* Hero Section */}
      <main className="flex flex-col lg:flex-row items-center justify-between min-h-[calc(100vh-120px)] px-8 md:px-16 py-8">
        {/* Left Content */}
        <div className="flex-1 max-w-2xl lg:pr-12 mb-8 lg:mb-0">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Hi!
              <br />
              {"I'm a UX Designer,"}
              <br />
              {"& Data Specialist"}
            </h1>

            <div className="space-y-2">
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                I bridge the gap between business needs and technology solutions, delivering exceptional insights
                through analytics and user-centered design.
              </p>
              <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                <button
                  onClick={() => setShowCertificate(true)}
                  className="text-blue-600 hover:text-blue-800 underline decoration-dotted underline-offset-4 transition-colors cursor-pointer"
                >
                  HFI - CUA
                </button>{" "}
                Certified Senior User Experience Designer
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <Button
                variant="outline"
                size="lg"
                className="bg-white text-gray-800 border-gray-300 hover:bg-gray-50 px-8 py-3 text-sm font-medium tracking-wider uppercase"
                asChild
              >
                <Link href="#work">MY WORK</Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="bg-white text-gray-800 border-gray-300 hover:bg-gray-50 px-8 py-3 text-sm font-medium tracking-wider uppercase"
                asChild
              >
                <Link href="#about">ABOUT ME</Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="bg-white text-gray-800 border-gray-300 hover:bg-gray-50 px-8 py-3 text-sm font-medium tracking-wider uppercase"
                asChild
              >
                <Link href="https://medium.com/@chrisshand27" target="_blank" rel="noopener noreferrer">
                  BLOGS
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Right Side - Animated Patterns */}
        <div className="flex-1 relative min-h-[500px] lg:min-h-[600px] flex items-center justify-center">
          {/* Background Grid Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="grid grid-cols-8 grid-rows-8 h-full w-full gap-4">
              {Array.from({ length: 64 }).map((_, i) => (
                <div
                  key={i}
                  className="bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg animate-pulse"
                  style={{
                    animationDelay: `${i * 0.1}s`,
                    animationDuration: `${2 + (i % 3)}s`,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Floating Geometric Shapes */}
          <div className="absolute inset-0">
            {/* Large Circle */}
            <div
              className="absolute top-20 right-20 w-32 h-32 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full opacity-20 animate-bounce"
              style={{ animationDuration: "3s" }}
            />

            {/* Medium Triangle */}
            <div
              className="absolute top-40 left-16 w-0 h-0 border-l-[30px] border-r-[30px] border-b-[52px] border-l-transparent border-r-transparent border-b-pink-400 opacity-30 animate-pulse"
              style={{ animationDuration: "2.5s" }}
            />

            {/* Small Squares */}
            <div
              className="absolute bottom-32 right-32 w-16 h-16 bg-gradient-to-br from-green-400 to-blue-500 rotate-45 opacity-25 animate-spin"
              style={{ animationDuration: "8s" }}
            />

            {/* Hexagon */}
            <div
              className="absolute bottom-20 left-20 w-20 h-20 bg-gradient-to-r from-purple-400 to-pink-500 opacity-20 animate-pulse clip-hexagon"
              style={{ animationDuration: "4s" }}
            />

            {/* Floating Dots */}
            <div
              className="absolute top-32 left-32 w-4 h-4 bg-blue-500 rounded-full opacity-40 animate-bounce"
              style={{ animationDelay: "0.5s", animationDuration: "2s" }}
            />
            <div
              className="absolute top-60 right-40 w-3 h-3 bg-purple-500 rounded-full opacity-50 animate-bounce"
              style={{ animationDelay: "1s", animationDuration: "2.5s" }}
            />
            <div
              className="absolute bottom-40 left-40 w-5 h-5 bg-pink-500 rounded-full opacity-30 animate-bounce"
              style={{ animationDelay: "1.5s", animationDuration: "3s" }}
            />
          </div>

          {/* Central Design Element */}
          <div className="relative z-10 flex items-center justify-center">
            <div className="relative">
              {/* Outer Ring */}
              <div
                className="w-64 h-64 border-4 border-gradient-to-r from-blue-400 to-purple-500 rounded-full animate-spin opacity-30"
                style={{ animationDuration: "20s" }}
              />

              {/* Middle Ring */}
              <div
                className="absolute inset-8 w-48 h-48 border-2 border-gradient-to-r from-purple-400 to-pink-500 rounded-full animate-spin opacity-40"
                style={{ animationDuration: "15s", animationDirection: "reverse" }}
              />

              {/* Inner Circle with Gradient */}
              <div className="absolute inset-16 w-32 h-32 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-full animate-pulse opacity-60" />

              {/* Center Icon/Symbol */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg animate-pulse">
                  <svg className="w-8 h-8 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Particle Effect */}
          <div className="absolute inset-0 overflow-hidden">
            {Array.from({ length: 20 }).map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-blue-400 rounded-full animate-ping opacity-20"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${2 + Math.random() * 2}s`,
                }}
              />
            ))}
          </div>
        </div>

        {/* Certificate Modal */}
        {showCertificate && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-auto relative">
              <button
                onClick={() => setShowCertificate(false)}
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-2xl font-bold z-10 bg-white rounded-full w-8 h-8 flex items-center justify-center shadow-lg"
              >
                ×
              </button>
              <div className="p-6">
                <Image
                  src="/images/hfi-cua-certificate.png"
                  alt="HFI CUA Certificate - Chris Shan D'Rozario Certified Usability Analyst"
                  width={1200}
                  height={900}
                  className="w-full h-auto rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Portfolio Section */}
      <section id="work" className="bg-gray-100 py-16 px-8 md:px-16">
        {/* Section Header */}
        <div className="flex justify-between items-center mb-4">
          <div className="text-2xl md:text-3xl font-light text-gray-600 italic">Chris Shan D' Rozario</div>
          <nav className="hidden md:flex space-x-8">
            <Link href="#work" className="text-gray-600 hover:text-gray-900 transition-colors">
              my work
            </Link>
            <Link href="#about" className="text-gray-600 hover:text-gray-900 transition-colors">
              about me
            </Link>
          </nav>
        </div>

        <div className="max-w-7xl mx-auto relative">
          {/* Parallax Background Elements */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-20 left-10 w-32 h-32 bg-blue-100 rounded-full opacity-20 animate-pulse"></div>
            <div className="absolute top-40 right-20 w-24 h-24 bg-purple-100 rounded-full opacity-30 animate-bounce"></div>
            <div className="absolute bottom-20 left-1/4 w-20 h-20 bg-pink-100 rounded-full opacity-25 animate-pulse"></div>
          </div>

          {/* Main Content with Parallax Effect */}
          <div className="relative z-10 transform transition-transform duration-1000 ease-out">
            <div className="mb-12 transform hover:scale-105 transition-transform duration-500">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 bg-clip-text text-transparent">
                My work
              </h2>
              <p className="text-lg text-gray-600">Some of my recent projects..</p>
            </div>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {/* Supercharging UX Research with Claude - FIRST */}
              <Link href="/case-studies/ux-research-with-claude" className="group cursor-pointer block">
                <div className="bg-white rounded-lg overflow-hidden mb-4 relative aspect-[4/3] border">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/claude%20ux%20research-lec5dGmJDAYklEpd6PLlyM425gwDxB.png"
                    alt="Supercharging UX Research with Claude - UX research workspace with user personas, affinity diagrams, and research artifacts"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-orange-500 rounded flex-shrink-0 mt-1"></div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Supercharging UX Research with Claude</h3>
                    <div className="flex flex-wrap gap-2 text-xs text-gray-600">
                      <span className="bg-gray-200 px-2 py-1 rounded">AI</span>
                      <span className="bg-gray-200 px-2 py-1 rounded">UX RESEARCH</span>
                    </div>
                  </div>
                </div>
              </Link>

              {/* Travel Booking - End-to-end UX Case Study */}
              <Link href="/case-studies/travel-booking-ux" className="group cursor-pointer block">
                <div className="bg-white rounded-lg overflow-hidden mb-4 relative aspect-[4/3] border">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-jtDhDkUT6UsV9H82w1Kr43ERwRBEnZ.png"
                    alt="Travel Booking UX Case Study - Before and After design comparison of Firefly Express"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-rose-500 rounded flex-shrink-0 mt-1"></div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Travel Booking - End-to-end UX Case Study</h3>
                    <div className="flex flex-wrap gap-2 text-xs text-gray-600">
                      <span className="bg-gray-200 px-2 py-1 rounded">UX RESEARCH</span>
                      <span className="bg-gray-200 px-2 py-1 rounded">UI DESIGN</span>
                    </div>
                  </div>
                </div>
              </Link>

              {/* The Agentic Design Engine */}
              <Link href="/case-studies/agentic-design-engine" className="group cursor-pointer block">
                <div className="bg-white rounded-lg overflow-hidden mb-4 relative aspect-[4/3] border">
                  <Image
                    src="/images/agentic-design-engine-project.jpg"
                    alt="The Agentic Design Engine - Multi-Agent UX Automation System"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-indigo-500 rounded flex-shrink-0 mt-1"></div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">The Agentic Design Engine</h3>
                    <div className="flex flex-wrap gap-2 text-xs text-gray-600">
                      <span className="bg-gray-200 px-2 py-1 rounded">AI AGENTS</span>
                      <span className="bg-gray-200 px-2 py-1 rounded">AUTOMATION</span>
                    </div>
                  </div>
                </div>
              </Link>

              {/* Cosmetic Injectables Clinic */}
              <Link href="/case-studies/cosmetic-injectables-clinic" className="group cursor-pointer block">
                <div className="bg-white rounded-lg overflow-hidden mb-4 relative aspect-[4/3] border">
                  <Image
                    src="/images/cosmetic-clinic-laptop-mockup.png"
                    alt="Cosmetic Injectables Clinic - Responsive Web Design"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-gray-300 rounded flex-shrink-0 mt-1"></div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Cosmetic Injectables Clinic</h3>
                    <div className="flex flex-wrap gap-2 text-xs text-gray-600">
                      <span className="bg-gray-200 px-2 py-1 rounded">UX RESEARCH</span>
                      <span className="bg-gray-200 px-2 py-1 rounded">UI REVAMP</span>
                    </div>
                  </div>
                </div>
              </Link>

              {/* redBus Ticket Booking */}
              <Link href="/case-studies/redbus-ticket-booking" className="group cursor-pointer block">
                <div className="bg-white rounded-lg overflow-hidden mb-4 relative aspect-[4/3] border">
                  <Image
                    src="/images/redbus-project.png"
                    alt="redBus Ticket Booking Interface"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-gray-300 rounded flex-shrink-0 mt-1"></div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">redBus Ticket Booking</h3>
                    <div className="flex flex-wrap gap-2 text-xs text-gray-600">
                      <span className="bg-gray-200 px-2 py-1 rounded">UX CASE STUDY</span>
                    </div>
                  </div>
                </div>
              </Link>

              {/* Car Locating App */}
              <Link href="/case-studies/car-locating-app" className="group cursor-pointer block">
                <div className="bg-white rounded-lg overflow-hidden mb-4 relative aspect-[4/3] border">
                  <Image
                    src="/images/car-locator-project.png"
                    alt="Car Locating App Interface"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-gray-300 rounded flex-shrink-0 mt-1"></div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Car Locating App</h3>
                    <div className="flex flex-wrap gap-2 text-xs text-gray-600">
                      <span className="bg-gray-200 px-2 py-1 rounded">UX CASE STUDY</span>
                    </div>
                  </div>
                </div>
              </Link>

              {/* Primary Schooling Online Education System - 5th position */}
              <Link href="/case-studies/primary-schooling-online-education" className="group cursor-pointer block">
                <div className="bg-white rounded-lg overflow-hidden mb-4 relative aspect-[4/3] border">
                  <Image
                    src="/images/primary-education-thumbnail.png"
                    alt="Primary Schooling Online Education System - Student Learning Interface"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-400 rounded flex-shrink-0 mt-1"></div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Primary Schooling Online Education System</h3>
                    <div className="flex flex-wrap gap-2 text-xs text-gray-600">
                      <span className="bg-gray-200 px-2 py-1 rounded">UX RESEARCH</span>
                      <span className="bg-gray-200 px-2 py-1 rounded">WIREFRAMES</span>
                    </div>
                  </div>
                </div>
              </Link>

              {/* Electric Vehicle Insights Dashboard - Last position */}
              <Link href="/case-studies/ev-insights-dashboard" className="group cursor-pointer block">
                <div className="bg-white rounded-lg overflow-hidden mb-4 relative aspect-[4/3] border">
                  <Image
                    src="/images/ev-dashboard-project.png"
                    alt="Electric Vehicle Insights Dashboard - Tableau Analytics"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-gray-300 rounded flex-shrink-0 mt-1"></div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Electric Vehicle Insights Dashboard</h3>
                    <div className="flex flex-wrap gap-2 text-xs text-gray-600">
                      <span className="bg-gray-200 px-2 py-1 rounded">DATA ANALYTICS</span>
                      <span className="bg-gray-200 px-2 py-1 rounded">TABLEAU</span>
                    </div>
                  </div>
                </div>
              </Link>
            </div>

            {/* My Design Process */}
            <div className="flex justify-center">
              <Image
                src="/images/my-design-process.png"
                alt="My Design Process: Research, Analysis, Define, Ideate, Design, Test, Implement - showing iterative feedback loops and problem identification"
                width={1400}
                height={400}
                className="w-full max-w-6xl h-auto"
              />
            </div>

            {/* About Me Section */}
            <div id="about" className="bg-white py-16 px-8 md:px-16 mt-16">
              <div className="max-w-6xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  {/* Left Content */}
                  <div className="space-y-6">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">Hi there!</h2>

                    <p className="text-lg text-gray-700 leading-relaxed">
                      I'm Chris Shan D' Rozario, a competent professional, enthusiastic and inclusive leader. My passion
                      lies at the intersection of user goals and business requirements, where I collaborate with
                      talented engineers, designers, and managers to craft optimal, user-focused solutions.
                    </p>

                    <p className="text-lg text-gray-700 leading-relaxed">
                      With a strong foundation in design, I create interfaces that blend functionality with aesthetic
                      appeal, while my Master's in Business Analytics has sharpened my ability to approach UX with a
                      more analytical and data-driven focus. This balance of creativity and analytics empowers me to
                      design products that are not only visually engaging but also strategically aligned with business
                      outcomes.
                    </p>

                    <p className="text-lg text-gray-700 leading-relaxed">
                      I dedicate significant effort and attention to detail in my research and process, ensuring
                      comprehensive experiences for both users and environments. Beyond work, I enjoy painting and
                      nurturing my plants, which continually inspire my creativity and attention to detail.
                    </p>
                  </div>

                  {/* Right Photo */}
                  <div className="flex justify-center lg:justify-end">
                    <div className="w-full max-w-md">
                      <Image
                        src="/images/chris-photo.png"
                        alt="Chris Shan D' Rozario - UX Designer & Data Specialist"
                        width={400}
                        height={500}
                        className="w-full h-auto rounded-2xl shadow-lg"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Information Section */}
            <div className="bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 py-16 px-8 md:px-16 mt-16">
              <div className="max-w-4xl mx-auto text-center">
                <h3 className="text-3xl font-bold text-white mb-8">Let's Connect</h3>
                <div className="grid md:grid-cols-3 gap-8">
                  {/* Email */}
                  <div className="group">
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                      <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-400 transition-colors">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                          />
                        </svg>
                      </div>
                      <h4 className="text-white font-semibold mb-2">Email</h4>
                      <a
                        href="mailto:chrisshand27@gmail.com"
                        className="text-blue-200 hover:text-white transition-colors text-sm"
                      >
                        chrisshand27@gmail.com
                      </a>
                    </div>
                  </div>

                  {/* LinkedIn */}
                  <div className="group">
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                      <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-500 transition-colors">
                        <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                        </svg>
                      </div>
                      <h4 className="text-white font-semibold mb-2">LinkedIn</h4>
                      <a
                        href="http://www.linkedin.com/in/chrisshan"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-200 hover:text-white transition-colors text-sm"
                      >
                        linkedin.com/in/chrisshan
                      </a>
                    </div>
                  </div>

                  {/* Mobile */}
                  <div className="group">
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                      <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-green-400 transition-colors">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                          />
                        </svg>
                      </div>
                      <h4 className="text-white font-semibold mb-2">Mobile</h4>
                      <a href="tel:+61451613381" className="text-blue-200 hover:text-white transition-colors text-sm">
                        +61 451 613 381
                      </a>
                    </div>
                  </div>
                </div>

                {/* Footer Text */}
                <div className="mt-12 pt-8 border-t border-white/20">
                  <p className="text-white/70 text-sm">
                    © 2025 Chris Shan D' Rozario. Crafting exceptional user experiences through design and data.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
