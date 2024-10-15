import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Target, Users, Search, Palette, TestTube, Eye } from "lucide-react"

export default function CosmeticInjectablesClinicCaseStudy() {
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
      <section className="bg-gradient-to-br from-pink-50 to-orange-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">Jab Lab Cosmetic Clinic</h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              UX Research and UI Revamp Process: Enhancing user experience and conversion rates for a medically
              supervised cosmetic injectables clinic
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <span className="bg-white px-4 py-2 rounded-full text-gray-700 shadow-sm">UX Research</span>
              <span className="bg-white px-4 py-2 rounded-full text-gray-700 shadow-sm">UI Design</span>
              <span className="bg-white px-4 py-2 rounded-full text-gray-700 shadow-sm">Usability Testing</span>
              <span className="bg-white px-4 py-2 rounded-full text-gray-700 shadow-sm">Competitor Analysis</span>
            </div>
          </div>

          {/* Hero Prototype */}
          <div className="flex justify-center">
            <div className="w-full max-w-4xl bg-white rounded-xl shadow-lg overflow-hidden border">
              <iframe
                src="https://www.figma.com/proto/ZNqrLZmLW1DRYim6LVG9vB/Jablab-Web?type=design&node-id=28-535&t=5rioskZJ9HCgaTl0-1&scaling=scale-down&page-id=0%3A1&embed_host=share"
                width="100%"
                height="700"
                allowFullScreen
                className="border-0"
                title="Jab Lab Web Prototype - Hero Demo"
              />
            </div>
          </div>
          <p className="text-sm text-gray-600 text-center mt-4 max-w-2xl mx-auto">
            Interactive prototype showcasing the complete web experience - click and explore the redesigned Jab Lab
            website
          </p>
        </div>
      </section>

      {/* Project Overview */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-center mb-8">
            <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mr-4">
              <Target className="w-6 h-6 text-pink-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Define Goals and Objectives</h2>
          </div>

          <div className="bg-pink-50 rounded-xl p-8 mb-8">
            <p className="text-lg text-gray-700 leading-relaxed">
              The primary aim of this project is to enhance Jab Lab's current website, ultimately boosting the
              conversion rate. This comprehensive process involves identifying existing usability issues, exploring
              potential competitors, and improving the website to minimize bounce rates. The target audience comprises
              individuals interested in cosmetic injections for their face and body.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Project Goals</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-pink-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Enhance conversion rates on the current website
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-pink-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Identify and resolve usability issues
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-pink-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Minimize bounce rates through improved UX
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-pink-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Create a seamless booking experience
                </li>
              </ul>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Target Audience</h3>
              <p className="text-gray-700 mb-4">
                Individuals interested in cosmetic injections for their face and body, seeking professional and
                medically supervised treatments.
              </p>
              <div className="space-y-2 text-sm text-gray-600">
                <div>
                  <strong>Demographics:</strong> Adults 25-55
                </div>
                <div>
                  <strong>Interests:</strong> Beauty, wellness, aesthetic treatments
                </div>
                <div>
                  <strong>Goals:</strong> Professional cosmetic enhancement
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Current Website Analysis */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center mb-8">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mr-4">
              <Search className="w-6 h-6 text-red-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Identifying Usability Issues</h2>
          </div>

          <p className="text-lg text-gray-700 mb-8 leading-relaxed max-w-3xl">
            I began by evaluating the performance of the current website, jablab.com, noting navigation problems and
            design inconsistencies. The initial step was to identify and document these usability issues.
          </p>

          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <Image
              src="/images/cosmetic-clinic-analysis.png"
              alt="Detailed UX Analysis of Current Jab Lab Website - Identifying Usability Issues"
              width={600}
              height={800}
              className="w-full max-w-2xl h-auto mx-auto"
            />
            <div className="p-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-3">Key Usability Issues Identified</h4>
              <div className="grid md:grid-cols-2 gap-6 text-sm text-gray-700">
                <div>
                  <h5 className="font-semibold text-red-600 mb-2">Navigation Problems:</h5>
                  <ul className="space-y-1">
                    <li>• Hidden hamburger menu on mobile</li>
                    <li>• Missing phone numbers in header</li>
                    <li>• Poor viewport optimization</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-semibold text-red-600 mb-2">Content Issues:</h5>
                  <ul className="space-y-1">
                    <li>• CTA appears before context</li>
                    <li>• Unclear service descriptions</li>
                    <li>• Missing trust indicators</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Competitor Analysis */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-center mb-8">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Competitor Analysis</h2>
          </div>

          <p className="text-lg text-gray-700 mb-8 leading-relaxed">
            A thorough competitor analysis revealed key competitors providing a superior user experience on their
            websites. These competitors, such as Dysport®, newimageeurope.com, and collinscosmeticclinic.com.au, were
            considered for this project.
          </p>

          <div className="bg-blue-50 rounded-xl p-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Common Features from Top Competitors</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className="text-gray-700">Placing contact information at the top of the website</span>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className="text-gray-700">Easily accessible 'Book a consultation' button</span>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className="text-gray-700">Real-time comparison of patients who underwent procedures</span>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className="text-gray-700">Clinic locations and Google map 'Get directions' link</span>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className="text-gray-700">Contact us form on the home page</span>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className="text-gray-700">Specialist information on the home page</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Wireframing & Prototyping */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-center mb-8">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-4">
              <Palette className="w-6 h-6 text-purple-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Wireframing & Prototyping</h2>
          </div>

          <p className="text-lg text-gray-700 mb-8 leading-relaxed">
            After analyzing competitor features and incorporating them into our design, a comprehensive wireframe
            structure was developed to address potential issues identified in the previous website. Interactive
            prototype links for both web and mobile wireframes were shared in Figma.
          </p>

          <div className="mt-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Interactive Prototypes</h3>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Web Interface Prototype */}
              <div className="space-y-4">
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Web Interface Prototype</h4>
                  <p className="text-gray-600 text-sm mb-4">
                    Interactive desktop experience with enhanced navigation and booking flow
                  </p>
                </div>

                <div className="bg-white rounded-xl shadow-lg overflow-hidden border">
                  <iframe
                    src="https://www.figma.com/proto/ZNqrLZmLW1DRYim6LVG9vB/Jablab-Web?type=design&node-id=28-535&t=5rioskZJ9HCgaTl0-1&scaling=scale-down&page-id=0%3A1&embed_host=share"
                    width="100%"
                    height="600"
                    allowFullScreen
                    className="border-0"
                    title="Jab Lab Web Prototype"
                  />
                </div>
                <p className="text-xs text-gray-500 text-center">
                  Click and interact with the prototype above to explore the web experience
                </p>
              </div>

              {/* Mobile Interface Prototype */}
              <div className="space-y-4">
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Mobile Interface Prototype</h4>
                  <p className="text-gray-600 text-sm mb-4">
                    Optimized mobile experience with touch-friendly interactions
                  </p>
                </div>

                <div className="bg-white rounded-xl shadow-lg overflow-hidden border">
                  <iframe
                    src="https://www.figma.com/proto/24oUTEeu76pMecA2PeRRnC/mobile-Jablab?type=design&node-id=1-2&t=YAKfGdta4BwAfCRr-1&scaling=scale-down&page-id=0%3A1&embed_host=share"
                    width="100%"
                    height="600"
                    allowFullScreen
                    className="border-0"
                    title="Jab Lab Mobile Prototype"
                  />
                </div>
                <p className="text-xs text-gray-500 text-center">
                  Click and interact with the prototype above to explore the mobile experience
                </p>
              </div>
            </div>

            <div className="mt-8 bg-purple-50 rounded-xl p-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-3">Prototype Features</h4>
              <div className="grid md:grid-cols-2 gap-6 text-sm text-gray-700">
                <div>
                  <h5 className="font-semibold text-purple-600 mb-2">Web Experience:</h5>
                  <ul className="space-y-1">
                    <li>• Enhanced navigation structure</li>
                    <li>• Prominent booking CTAs</li>
                    <li>• Clear service descriptions</li>
                    <li>• Trust-building elements</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-semibold text-purple-600 mb-2">Mobile Experience:</h5>
                  <ul className="space-y-1">
                    <li>• Touch-optimized interactions</li>
                    <li>• Simplified navigation</li>
                    <li>• Mobile-first booking flow</li>
                    <li>• Responsive design patterns</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Design */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center mb-8">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
              <Eye className="w-6 h-6 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Visual Design</h2>
          </div>

          <p className="text-lg text-gray-700 mb-12 leading-relaxed max-w-3xl">
            Following multiple usability testing iterations and issue resolutions, the final visual design was developed
            in adherence to branding guidelines, color schemes, and imagery.
          </p>

          {/* Interactive Prototypes */}
          <div className="mb-12">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Interactive Prototypes</h3>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Web Prototype */}
              <div className="space-y-4">
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Web Experience</h4>
                  <p className="text-gray-600 text-sm mb-4">
                    Interactive desktop prototype showcasing the complete user journey and enhanced booking flow
                  </p>
                </div>

                <div className="bg-white rounded-xl shadow-lg overflow-hidden border">
                  <iframe
                    src="https://www.figma.com/proto/ZNqrLZmLW1DRYim6LVG9vB/Jablab-Web?type=design&node-id=1-2&t=5rioskZJ9HCgaTl0-1&scaling=scale-down&page-id=0%3A1&embed_host=share"
                    width="100%"
                    height="500"
                    allowFullScreen
                    className="border-0"
                    title="Jab Lab Web Prototype - Final Design"
                  />
                </div>
                <p className="text-xs text-gray-500 text-center">Click and interact with the web prototype above</p>
              </div>

              {/* Mobile Prototype */}
              <div className="space-y-4">
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Mobile Experience</h4>
                  <p className="text-gray-600 text-sm mb-4">
                    Touch-optimized mobile prototype with streamlined navigation and booking process
                  </p>
                </div>

                <div className="bg-white rounded-xl shadow-lg overflow-hidden border">
                  <iframe
                    src="https://www.figma.com/proto/24oUTEeu76pMecA2PeRRnC/mobile-Jablab?type=design&node-id=1-204&t=2zncAtT95A8jDNek-1&scaling=scale-down&page-id=0%3A1&embed_host=share"
                    width="100%"
                    height="500"
                    allowFullScreen
                    className="border-0"
                    title="Jab Lab Mobile Prototype - Final Design"
                  />
                </div>
                <p className="text-xs text-gray-500 text-center">Click and interact with the mobile prototype above</p>
              </div>
            </div>

            <div className="mt-8 bg-green-50 rounded-xl p-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-3">Final Design Features</h4>
              <div className="grid md:grid-cols-2 gap-6 text-sm text-gray-700">
                <div>
                  <h5 className="font-semibold text-green-600 mb-2">Enhanced User Experience:</h5>
                  <ul className="space-y-1">
                    <li>• Professional imagery and branding</li>
                    <li>• Clear service descriptions</li>
                    <li>• Prominent booking CTAs</li>
                    <li>• Trust-building elements</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-semibold text-green-600 mb-2">Responsive Design:</h5>
                  <ul className="space-y-1">
                    <li>• Optimized for all devices</li>
                    <li>• Touch-friendly interactions</li>
                    <li>• Consistent brand experience</li>
                    <li>• Improved conversion flow</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Final Design Showcase */}
          </div>
        </div>
      </section>

      {/* Usability Testing */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-center mb-8">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mr-4">
              <TestTube className="w-6 h-6 text-orange-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Usability Testing</h2>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-sm">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Quick usability testing was conducted to identify improvements for the wireframes. The testing involved a
              few individuals, with an emphasis on adopting a user's perspective to evaluate the product. This iterative
              process identified areas for improvement, leading to refinement of the wireframes.
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Testing Methodology</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    User perspective evaluation
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    Iterative design improvements
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    Wireframe refinement process
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Key Findings</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    Improved navigation clarity
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    Enhanced booking flow
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    Better content hierarchy
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Conclusion */}
      <section className="py-16 bg-gradient-to-br from-pink-50 to-orange-50">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Conclusion</h2>

          <div className="bg-white rounded-xl p-8 shadow-sm mb-8">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Despite time constraints, this UX/UI revamp process was undertaken with enthusiasm. While real testing and
              iterative design were limited, the project significantly enhanced Jab Lab's website for a more seamless
              user experience.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              The comprehensive approach—from identifying usability issues to competitor analysis, wireframing, and
              visual design—resulted in a more user-friendly and conversion-optimized website that better serves the
              clinic's target audience.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 text-center shadow-sm">
              <div className="text-2xl font-bold text-pink-600 mb-2">Enhanced</div>
              <div className="text-gray-600 text-sm">User Experience</div>
            </div>
            <div className="bg-white rounded-xl p-6 text-center shadow-sm">
              <div className="text-2xl font-bold text-orange-600 mb-2">Improved</div>
              <div className="text-gray-600 text-sm">Conversion Flow</div>
            </div>
            <div className="bg-white rounded-xl p-6 text-center shadow-sm">
              <div className="text-2xl font-bold text-purple-600 mb-2">Optimized</div>
              <div className="text-gray-600 text-sm">Mobile Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* Next Steps */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">What's Next?</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            This project demonstrates my ability to conduct thorough UX research, identify usability issues, and create
            user-centered design solutions that drive business results.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild className="bg-pink-600 hover:bg-pink-700">
              <Link href="/#work">View More Projects</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="#about">About My Process</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
