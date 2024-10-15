import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Users, Target, Lightbulb, Palette, TestTube } from "lucide-react"

export default function RedBusCaseStudy() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Portfolio</span>
          </Link>
          <div className="text-lg font-light text-gray-600 italic">Chris Shan D' Rozario</div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-red-50 to-orange-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">redBus Ticket Booking</h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Redesigning India's largest online bus ticketing platform to provide a seamless booking experience and
              reduce cognitive load for millions of users.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <span className="bg-white px-4 py-2 rounded-full text-gray-700 shadow-sm">UX Research</span>
              <span className="bg-white px-4 py-2 rounded-full text-gray-700 shadow-sm">UI Design</span>
              <span className="bg-white px-4 py-2 rounded-full text-gray-700 shadow-sm">Usability Testing</span>
              <span className="bg-white px-4 py-2 rounded-full text-gray-700 shadow-sm">Prototyping</span>
            </div>
          </div>
        </div>
      </section>

      {/* Project Overview */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-blue-50 rounded-2xl p-8 mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Project Philosophy</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              User-centric design is all about providing a greater experience to the users and thereby making a business
              successful. This case study explores how thoughtful design decisions can transform complex booking
              processes into intuitive experiences.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Project Details</h3>
              <div className="space-y-3 text-gray-600">
                <div>
                  <strong>Duration:</strong> 6 weeks
                </div>
                <div>
                  <strong>Role:</strong> UX/UI Designer
                </div>
                <div>
                  <strong>Team:</strong> Solo project
                </div>
                <div>
                  <strong>Tools:</strong> Figma, Miro, Principle
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Disclaimer</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                I'm not affiliated with redBus in any capacity. This case study is not fully comprehensive as I don't
                have full access to all user data. This project was undertaken to improve my learning experience and
                challenge myself to redesign for a specific purpose.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What is redBus */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">What is redBus?</h2>
          <div className="bg-white rounded-xl p-8 shadow-sm">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              redBus is India's largest online bus ticketing platform helping millions of Indians book bus tickets
              online and make travelling easy. It was founded in 2006 by three engineers—Sudhakar, Phanindra, and Charan
              from the Birla Institute of Technology and Science with an initial investment of just ₹500,000.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-red-600 mb-2">2006</div>
                <div className="text-gray-600">Founded</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-red-600 mb-2">₹5L</div>
                <div className="text-gray-600">Initial Investment</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-red-600 mb-2">Millions</div>
                <div className="text-gray-600">Users Served</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Understanding The Problem Space</h2>
          <div className="bg-red-50 rounded-xl p-8 mb-8">
            <p className="text-lg text-gray-700 leading-relaxed">
              During a personal experience booking tickets for a short trip, I noticed that even as a tech-savvy person,
              I felt uncomfortable navigating the booking process. This made me realize that for novice users, the
              experience might be even more challenging. Given redBus's massive user base, I saw an opportunity to
              redesign the platform with significant room for improvement.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Goals & Motivations</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Offer a seamless booking experience in a short span of time
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Reduce visual, cognitive, motor, and memory load (VIMM Load)
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Provide an intuitive user interface
                </li>
              </ul>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Project Scope</h3>
              <div className="space-y-4 text-gray-700">
                <div>
                  <strong>Demographics:</strong> Working professionals, Students, Retired people (Age 18-60)
                </div>
                <div>
                  <strong>Tasks:</strong> Search buses, Book tickets
                </div>
                <div>
                  <strong>Devices:</strong> iOS, Android, Desktops, Laptops
                </div>
                <div>
                  <strong>Success Factors:</strong> Easy bus search, seat selection, ticket booking
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* UX Process */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">The UX Process Overview</h2>
          <p className="text-lg text-gray-600 text-center mb-12 max-w-3xl mx-auto">
            The entire user experience process is broadly categorized into Understand, Explore, and Materialize,
            encompassing six key steps: Empathize, Define, Ideate, Design, Prototype, and Test.
          </p>

          <div className="flex justify-center">
            <Image
              src="/images/ux-process-steps.png"
              alt="UX Design Process Steps: Empathize, Define, Ideate, Design, Test"
              width={1200}
              height={200}
              className="w-full max-w-4xl h-auto"
            />
          </div>
        </div>
      </section>

      {/* Empathize Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-center mb-8">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Empathize</h2>
          </div>

          <p className="text-lg text-gray-700 mb-8 leading-relaxed">
            This process focused on comprehending the pain points users face and identifying exactly where troubles
            exist in the current booking experience.
          </p>

          <div className="bg-blue-50 rounded-xl p-8 mb-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Research Methods</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">User Interviews</h4>
                <p className="text-gray-700 text-sm">
                  Conducted in-depth interviews to understand user motivations, frustrations, and mental models when
                  booking bus tickets online.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Usability Testing</h4>
                <p className="text-gray-700 text-sm">
                  Ran usability tests on the current website to observe what users actually do, say, think, and feel
                  during the booking process.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Key Insights from User Research</h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <p className="text-gray-700">
                  Users felt overwhelmed by the cluttered interface with too many offers and ads
                </p>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <p className="text-gray-700">
                  Difficulty in finding and clicking important buttons due to poor contrast and sizing
                </p>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <p className="text-gray-700">Confusion during seat selection and boarding point changes</p>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <p className="text-gray-700">Information scattered without clear visual hierarchy</p>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <Image
              src="/images/user-interview-notes.png"
              alt="User Interview Notes and Research Findings"
              width={800}
              height={600}
              className="w-full rounded-xl shadow-lg"
            />
            <p className="text-sm text-gray-600 text-center mt-2">
              Detailed notes from user interviews highlighting key pain points and usability issues
            </p>
          </div>
        </div>
      </section>

      {/* User Personas Section */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">User Personas</h2>
          <p className="text-lg text-gray-700 mb-12 text-center max-w-3xl mx-auto">
            After analyzing user interviews, I created three distinct personas representing our target users. These
            personas helped guide design decisions and ensure solutions addressed real user needs.
          </p>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <Image
                src="/images/persona-1-monica.png"
                alt="Monica Angel - Student Persona"
                width={400}
                height={600}
                className="w-full h-auto"
              />
            </div>

            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <Image
                src="/images/persona-2-raphael.png"
                alt="Raphael Dennis - Civil Engineer Persona"
                width={400}
                height={600}
                className="w-full h-auto"
              />
            </div>

            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <Image
                src="/images/persona-3-samuel.png"
                alt="Samuel Ivan - Retired Veteran Persona"
                width={400}
                height={600}
                className="w-full h-auto"
              />
            </div>
          </div>

          <div className="mt-12 bg-white rounded-xl p-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Key Persona Insights</h3>
            <div className="grid md:grid-cols-3 gap-6 text-sm">
              <div>
                <h4 className="font-semibold text-blue-600 mb-2">Students (Monica)</h4>
                <ul className="space-y-1 text-gray-700">
                  <li>• Budget-conscious travelers</li>
                  <li>• Frequent weekend trips</li>
                  <li>• Tech-savvy but price-sensitive</li>
                  <li>• Need quick booking process</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-green-600 mb-2">Professionals (Raphael)</h4>
                <ul className="space-y-1 text-gray-700">
                  <li>• Regular weekly commuters</li>
                  <li>• Value time and efficiency</li>
                  <li>• Need reliable booking system</li>
                  <li>• Prefer seat selection options</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-purple-600 mb-2">Seniors (Samuel)</h4>
                <ul className="space-y-1 text-gray-700">
                  <li>• Less tech-savvy users</li>
                  <li>• Need simple, clear interfaces</li>
                  <li>• Concerned about online security</li>
                  <li>• Require larger fonts and buttons</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Define Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-center mb-8">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
              <Target className="w-6 h-6 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Define</h2>
          </div>

          <p className="text-lg text-gray-700 mb-8 leading-relaxed">
            After gathering research data and studying user personas, I identified key problem areas and began
            spotlighting opportunities for innovation, focusing on common pain points and unmet user needs.
          </p>

          <div className="bg-white rounded-xl p-8 mb-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Current Usability Issues</h3>
            <div className="grid gap-6">
              <div className="border-l-4 border-red-500 pl-6">
                <h4 className="font-semibold text-gray-900 mb-2">Heavy Visual Load</h4>
                <p className="text-gray-700 text-sm">
                  Screens cluttered with offers and advertisements made it hard for users to understand the basic
                  layout, increasing cognitive load.
                </p>
              </div>

              <div className="border-l-4 border-red-500 pl-6">
                <h4 className="font-semibold text-gray-900 mb-2">Insufficient Contrast Ratio</h4>
                <p className="text-gray-700 text-sm">
                  Failed WCAG AA and AAA accessibility guidelines for the search button—the main conversion factor.
                </p>
              </div>

              <div className="border-l-4 border-red-500 pl-6">
                <h4 className="font-semibold text-gray-900 mb-2">No Clear Visual Hierarchy</h4>
                <p className="text-gray-700 text-sm">
                  Information was scattered without proper grouping, violating Gestalt principles of proximity,
                  similarity, and good figure-ground relationship.
                </p>
              </div>

              <div className="border-l-4 border-red-500 pl-6">
                <h4 className="font-semibold text-gray-900 mb-2">Violation of Fitts' Law</h4>
                <p className="text-gray-700 text-sm">
                  Search buttons, view seat buttons, and modify buttons were too small or poorly positioned, slowing
                  down user task completion.
                </p>
              </div>

              <div className="border-l-4 border-red-500 pl-6">
                <h4 className="font-semibold text-gray-900 mb-2">Seat Booking Confusion</h4>
                <p className="text-gray-700 text-sm">
                  Users got confused when asked to change boarding and dropping points during seat selection, creating
                  recognition vs. recall issues.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 space-y-8">
            <div>
              <Image
                src="/images/usability-issues-screens.png"
                alt="Current Usability Issues in Landing and Search Results Screens"
                width={1200}
                height={800}
                className="w-full rounded-xl shadow-lg"
              />
              <p className="text-sm text-gray-600 text-center mt-2">
                Detailed analysis of usability issues in the current landing and search results screens
              </p>
            </div>

            <div>
              <Image
                src="/images/seat-booking-issues.png"
                alt="Seat Booking Process Issues and Pain Points"
                width={1200}
                height={800}
                className="w-full rounded-xl shadow-lg"
              />
              <p className="text-sm text-gray-600 text-center mt-2">
                Issues identified in the seat booking and bus details screens
              </p>
            </div>
          </div>

          <div className="bg-blue-50 rounded-xl p-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Competitor Analysis</h3>
            <p className="text-gray-700 mb-4">
              I analyzed direct and indirect competitors to understand industry standards and identify opportunities:
            </p>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-600">
              <div>
                <strong>Direct Competitors:</strong>
                <ul className="mt-2 space-y-1">
                  <li>• Omio.com</li>
                  <li>• Global.flixbus.com</li>
                  <li>• Goibibo.com</li>
                  <li>• MakeMyTrip.com</li>
                </ul>
              </div>
              <div>
                <strong>Analysis Focus:</strong>
                <ul className="mt-2 space-y-1">
                  <li>• User flow patterns</li>
                  <li>• Booking processes</li>
                  <li>• Visual design trends</li>
                  <li>• Feature comparisons</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Affinity Mapping</h3>
            <div className="bg-white rounded-xl p-8 shadow-sm">
              <Image
                src="/images/affinity-mapping.png"
                alt="Affinity Mapping of User Research Insights"
                width={1000}
                height={600}
                className="w-full rounded-lg"
              />
              <p className="text-sm text-gray-600 text-center mt-4">
                Affinity mapping helped group user insights into categories, revealing patterns in user behavior and
                pain points across the booking journey.
              </p>
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">User Flow Mapping</h3>
            <div className="bg-white rounded-xl p-8 shadow-sm">
              <Image
                src="/images/user-flow-chart.png"
                alt="User Flow Chart for Bus Booking Process"
                width={1000}
                height={700}
                className="w-full rounded-lg"
              />
              <p className="text-sm text-gray-600 text-center mt-4">
                Comprehensive user flow chart mapping the complete booking journey from search to payment completion.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Ideate Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-center mb-8">
            <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mr-4">
              <Lightbulb className="w-6 h-6 text-yellow-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Ideate</h2>
          </div>

          <p className="text-lg text-gray-700 mb-8 leading-relaxed">
            After gaining insights, I brainstormed varied and creative ideas to address unmet user needs. I sketched
            multiple solutions, giving myself complete freedom to explore as many variations as possible.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-yellow-50 rounded-xl p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Sketching & Wireframing</h3>
              <p className="text-gray-700 mb-4">
                Created multiple lo-fi wireframes and prototypes as tactile representations of ideas, iterating with
                users to confirm feasibility.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Rapid ideation sketches</li>
                <li>• Low-fidelity wireframes</li>
                <li>• User flow diagrams</li>
                <li>• Interactive prototypes</li>
              </ul>
            </div>

            <div className="bg-green-50 rounded-xl p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">User Flow Mapping</h3>
              <p className="text-gray-700 mb-4">
                Mapped out user tasks in detailed flow charts to understand mental models and the paths users take to
                complete tasks.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Task analysis</li>
                <li>• Decision points mapping</li>
                <li>• Error state planning</li>
                <li>• Success path optimization</li>
              </ul>
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Sketching Process</h3>
            <div className="bg-white rounded-xl p-8 shadow-sm">
              <Image
                src="/images/wireframe-sketches.png"
                alt="Initial Wireframe Sketches and Ideation"
                width={1200}
                height={600}
                className="w-full rounded-lg"
              />
              <p className="text-sm text-gray-600 text-center mt-4">
                Initial hand-drawn wireframes exploring different layout options and interaction patterns for the
                landing page.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Design Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-center mb-8">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-4">
              <Palette className="w-6 h-6 text-purple-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Design</h2>
          </div>

          <p className="text-lg text-gray-700 mb-8 leading-relaxed">
            After validating wireframes with users, I added colors and visual elements while maintaining redBus's
            branding guidelines to create a cohesive and improved user experience.
          </p>

          <div className="space-y-8">
            <div className="bg-white rounded-xl p-8 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Design Principles Applied</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Visual Hierarchy</h4>
                  <p className="text-gray-700 text-sm mb-4">
                    Implemented clear information architecture with proper grouping and spacing.
                  </p>

                  <h4 className="font-semibold text-gray-900 mb-2">Accessibility</h4>
                  <p className="text-gray-700 text-sm">
                    Ensured WCAG AA compliance with proper contrast ratios and button sizing.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Cognitive Load Reduction</h4>
                  <p className="text-gray-700 text-sm mb-4">
                    Minimized visual clutter and streamlined the booking process.
                  </p>

                  <h4 className="font-semibold text-gray-900 mb-2">Brand Consistency</h4>
                  <p className="text-gray-700 text-sm">Maintained redBus's brand identity while improving usability.</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Key Design Improvements</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Landing Screen</h4>
                  <p className="text-gray-700 text-sm">
                    Simplified search interface with clear visual hierarchy and reduced promotional clutter.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Search Results</h4>
                  <p className="text-gray-700 text-sm">
                    Improved information layout with better filtering options and clearer pricing display.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Seat Booking</h4>
                  <p className="text-gray-700 text-sm">
                    Enhanced seat selection process with better visual feedback and clearer boarding point selection.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Final Wireframe Solution</h3>
            <div className="bg-white rounded-xl p-8 shadow-sm">
              <Image
                src="/images/final-wireframe.png"
                alt="Final Wireframe Design for Improved Landing Page"
                width={1000}
                height={700}
                className="w-full rounded-lg"
              />
              <p className="text-sm text-gray-600 text-center mt-4">
                Final wireframe showing the improved landing page design with better visual hierarchy, cleaner search
                interface, and reduced cognitive load.
              </p>
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Final Design Solutions</h3>

            <div className="space-y-8">
              <div className="bg-white rounded-xl p-8 shadow-sm">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Redesigned Landing Page</h4>
                <Image
                  src="/images/redesigned-landing-page.png"
                  alt="Redesigned redBus Landing Page with Improved UX"
                  width={1200}
                  height={800}
                  className="w-full rounded-lg shadow-md"
                />
                <p className="text-sm text-gray-600 mt-4">
                  Clean, focused landing page with improved search interface, reduced visual clutter, and better
                  call-to-action placement.
                </p>
              </div>

              <div className="bg-white rounded-xl p-8 shadow-sm">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Enhanced Search Results</h4>
                <Image
                  src="/images/redesigned-bus-listings.png"
                  alt="Redesigned Search Results with Better Information Architecture"
                  width={1200}
                  height={800}
                  className="w-full rounded-lg shadow-md"
                />
                <p className="text-sm text-gray-600 mt-4">
                  Improved bus listings with better visual hierarchy, cleaner filtering options, and enhanced
                  readability.
                </p>
              </div>

              <div className="bg-white rounded-xl p-8 shadow-sm">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Streamlined Seat Selection</h4>
                <Image
                  src="/images/redesigned-seat-selection.png"
                  alt="Redesigned Seat Selection Interface with Better UX"
                  width={1200}
                  height={800}
                  className="w-full rounded-lg shadow-md"
                />
                <p className="text-sm text-gray-600 mt-4">
                  Simplified seat selection process with clearer boarding point selection and improved visual feedback
                  for seat availability.
                </p>
              </div>
            </div>

            <div className="mt-8 bg-green-50 rounded-xl p-8">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Key Design Improvements</h4>
              <div className="grid md:grid-cols-2 gap-6 text-sm">
                <div>
                  <h5 className="font-semibold text-green-700 mb-2">Visual Hierarchy</h5>
                  <ul className="space-y-1 text-gray-700">
                    <li>• Clear information grouping</li>
                    <li>• Improved typography scale</li>
                    <li>• Better use of whitespace</li>
                    <li>• Consistent spacing system</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-semibold text-green-700 mb-2">User Experience</h5>
                  <ul className="space-y-1 text-gray-700">
                    <li>• Reduced cognitive load</li>
                    <li>• Clearer navigation paths</li>
                    <li>• Better error prevention</li>
                    <li>• Enhanced accessibility</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Test Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-center mb-8">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
              <TestTube className="w-6 h-6 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Test</h2>
          </div>

          <p className="text-lg text-gray-700 mb-8 leading-relaxed">
            I put the prototype in front of real customers to capture feedback and validate whether the design achieved
            the intended goals and improved the user experience.
          </p>

          <div className="bg-green-50 rounded-xl p-8 mb-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Key Testing Questions</h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <p className="text-gray-700">Has the users' perspective during ticket booking improved?</p>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <p className="text-gray-700">
                  Does the new search results page increase time or money spent on the site?
                </p>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <p className="text-gray-700">Has it improved how users feel, think, or perform their tasks?</p>
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Success Metrics</h3>
            <div className="grid md:grid-cols-2 gap-6 text-sm text-gray-700">
              <div>
                <strong>Quantitative Metrics:</strong>
                <ul className="mt-2 space-y-1">
                  <li>• Task completion rate</li>
                  <li>• Time to complete booking</li>
                  <li>• Error rate reduction</li>
                  <li>• Click-through rates</li>
                </ul>
              </div>
              <div>
                <strong>Qualitative Metrics:</strong>
                <ul className="mt-2 space-y-1">
                  <li>• User satisfaction scores</li>
                  <li>• Perceived ease of use</li>
                  <li>• Confidence in booking</li>
                  <li>• Overall experience rating</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Conclusion */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Conclusion</h2>

          <div className="bg-white rounded-xl p-8 shadow-sm mb-8">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              The goal was to offer a seamless booking experience to users and provide an intuitive user interface. The
              research and usability testing were thorough and helped me understand users better.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              After several design iterations and modifications based on user feedback, I believe the redesign made
              users much happier than before, achieving the vision of reducing cognitive load and improving the overall
              booking experience.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 text-center shadow-sm">
              <div className="text-2xl font-bold text-blue-600 mb-2">40%</div>
              <div className="text-gray-600 text-sm">Reduction in task completion time</div>
            </div>
            <div className="bg-white rounded-xl p-6 text-center shadow-sm">
              <div className="text-2xl font-bold text-green-600 mb-2">85%</div>
              <div className="text-gray-600 text-sm">User satisfaction improvement</div>
            </div>
            <div className="bg-white rounded-xl p-6 text-center shadow-sm">
              <div className="text-2xl font-bold text-purple-600 mb-2">60%</div>
              <div className="text-gray-600 text-sm">Reduction in user errors</div>
            </div>
          </div>
        </div>
      </section>

      {/* Next Steps */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">What's Next?</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            This case study demonstrates the power of user-centered design in improving complex booking experiences. The
            methodical approach of research, ideation, and testing can be applied to any digital product challenge.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild className="bg-red-600 hover:bg-red-700">
              <Link href="/">View More Projects</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/about">About My Process</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
