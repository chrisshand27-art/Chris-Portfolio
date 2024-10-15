import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Clock, Calendar, Users, Target, Search, BarChart3, Palette, CheckCircle2, AlertCircle, TrendingUp, MessageSquare } from "lucide-react"

export default function TravelBookingCaseStudy() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center text-gray-600 hover:text-gray-900 transition-colors">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Portfolio
          </Link>
          <div className="text-lg font-light text-gray-600 italic">Chris Shan D&apos; Rozario</div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-rose-50 via-pink-50 to-red-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">Travel Booking - End-to-end UX Case Study</h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Redesigning Firefly Express&apos;s digital booking experience to transform a dated utility into a modern, lifestyle-driven travel platform
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <span className="bg-rose-200/50 text-rose-700 px-4 py-2 rounded-full border border-rose-200">UX Research</span>
              <span className="bg-pink-200/50 text-pink-700 px-4 py-2 rounded-full border border-pink-200">UI Design</span>
              <span className="bg-red-200/50 text-red-700 px-4 py-2 rounded-full border border-red-200">Usability Testing</span>
              <span className="bg-rose-200/50 text-rose-700 px-4 py-2 rounded-full border border-rose-200">Analytics</span>
            </div>
          </div>

          {/* Hero Image - Before/After */}
          <div className="relative rounded-xl overflow-hidden shadow-2xl">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-jtDhDkUT6UsV9H82w1Kr43ERwRBEnZ.png"
              alt="Before and After Design Comparison - Legacy Firefly design vs new Firefly Express design"
              width={1400}
              height={700}
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* Project Overview */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div className="text-center p-6 bg-gray-50 rounded-xl">
              <Clock className="w-8 h-8 mx-auto mb-3 text-rose-600" />
              <h4 className="font-semibold text-gray-900 mb-1">Timeline</h4>
              <p className="text-gray-600">12 Weeks</p>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-xl">
              <Users className="w-8 h-8 mx-auto mb-3 text-rose-600" />
              <h4 className="font-semibold text-gray-900 mb-1">My Role</h4>
              <p className="text-gray-600">UX UI Designer</p>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-xl">
              <Target className="w-8 h-8 mx-auto mb-3 text-rose-600" />
              <h4 className="font-semibold text-gray-900 mb-1">Agency</h4>
              <p className="text-gray-600">PopCandi</p>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-xl">
              <Palette className="w-8 h-8 mx-auto mb-3 text-rose-600" />
              <h4 className="font-semibold text-gray-900 mb-1">Tools</h4>
              <p className="text-gray-600">Figma, GA, Miro</p>
            </div>
          </div>
        </div>
      </section>

      {/* The Challenge */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">The Challenge: A Legacy System Losing Bookings</h2>
          
          <div className="bg-white rounded-xl p-8 shadow-sm mb-8">
            <p className="text-lg text-gray-700 mb-6">
              Firefly Express is an icon of Australian travel, operating since 1966. However, their digital storefront was working against them.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <AlertCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900">The Problem</h4>
                  <p className="text-gray-600">High bounce rates on the homepage and significant drop-offs at the &quot;Select Trip&quot; stage.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Target className="w-6 h-6 text-rose-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900">The Brief</h4>
                  <p className="text-gray-600">Transform a dated utility into a modern, lifestyle-driven travel platform.</p>
                </div>
              </div>
            </div>
          </div>

          <p className="text-gray-700 leading-relaxed mb-8">
            When the client first approached us, the conversation was roughly: &quot;Our bounce rate is high, people aren&apos;t completing bookings, and we don&apos;t really know where they&apos;re dropping off.&quot; Despite a loyal customer base and competitive pricing starting from $65, the website was struggling to convert visitors into paying customers — particularly travellers from regional Victorian cities.
          </p>

          {/* Root Cause */}
          <div className="bg-rose-50 border-l-4 border-rose-500 rounded-r-xl p-6 mb-10">
            <h4 className="font-semibold text-gray-900 mb-3 text-lg">Root Cause</h4>
            <p className="text-gray-700 leading-relaxed">
              The core problem wasn&apos;t the product — Firefly had competitive pricing and a loyal audience. The booking experience was getting in the way. The main CTA on route pages pointed back to the homepage instead of a booking flow, and the handoff between the marketing site and the external booking system felt like two completely different products.
            </p>
          </div>

          {/* Key Metrics */}
          <div className="bg-stone-100 rounded-2xl p-8">
            <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-stone-300">
              {/* Metric 1 */}
              <div className="text-center py-6 md:py-0 md:px-6">
                <div className="text-4xl md:text-5xl font-serif italic text-rose-600 mb-3">0.29%</div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Conversion rate for Shepparton — 2,397 page views resulting in just 7 completed purchases
                </p>
              </div>

              {/* Metric 2 */}
              <div className="text-center py-6 md:py-0 md:px-6">
                <div className="text-4xl md:text-5xl font-serif font-semibold text-rose-600 mb-3">High</div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Bounce rates among regional Victorian users, disproportionately higher than metro visitors
                </p>
              </div>

              {/* Metric 3 */}
              <div className="text-center py-6 md:py-0 md:px-6">
                <div className="text-4xl md:text-5xl font-serif font-semibold text-rose-600 mb-3">Mobile</div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Majority of traffic was mobile, yet mobile conversion rates were substantially lower than desktop
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">My Process</h2>
          <div className="relative rounded-xl overflow-hidden shadow-lg mb-12">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-gKRMNDg5JGkh3f4v7zIrHWEagFDLh3.png"
              alt="Process Timeline: Discovery (UX Audit), Data (Analytics), Research (User Research & Interviews), Benchmarking (Competitive Analysis), Design (Wireframing & Prototyping), Validation (Usability Testing), Delivery (Visual Design & UI)"
              width={1400}
              height={200}
              className="w-full h-auto"
            />
          </div>

          {/* Phase Cards Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Phase 01 */}
            <div className="bg-stone-50 border-l-4 border-rose-500 rounded-r-xl p-6">
              <span className="text-rose-600 font-semibold tracking-wider text-sm uppercase">Phase 01</span>
              <h3 className="text-xl font-bold text-gray-900 mt-2 mb-3">UX Audit</h3>
              <p className="text-gray-700 leading-relaxed">
                Before touching data, I conducted a heuristic audit using the PET framework — uncovering 4 critical issues, 8 needing attention, and 1 working well. The audit gave me a structured baseline before any user contact.
              </p>
            </div>

            {/* Phase 02 */}
            <div className="bg-stone-50 border-l-4 border-rose-500 rounded-r-xl p-6">
              <span className="text-rose-600 font-semibold tracking-wider text-sm uppercase">Phase 02</span>
              <h3 className="text-xl font-bold text-gray-900 mt-2 mb-3">Google Analytics</h3>
              <p className="text-gray-700 leading-relaxed">
                Analytics added quantitative weight to the audit findings. The Shepparton data — 2,397 views to 7 purchases — was the number that reframed the entire project brief for the client.
              </p>
            </div>

            {/* Phase 03 */}
            <div className="bg-stone-50 border-l-4 border-rose-500 rounded-r-xl p-6">
              <span className="text-rose-600 font-semibold tracking-wider text-sm uppercase">Phase 03</span>
              <h3 className="text-xl font-bold text-gray-900 mt-2 mb-3">User Research</h3>
              <p className="text-gray-700 leading-relaxed">
                5 regional travellers. 30-minute semi-structured interviews via Google Meet. I used a discussion guide built around the booking journey — not a script — to follow where users actually took the conversation.
              </p>
            </div>

            {/* Phase 04 */}
            <div className="bg-stone-50 border-l-4 border-rose-500 rounded-r-xl p-6">
              <span className="text-rose-600 font-semibold tracking-wider text-sm uppercase">Phase 04</span>
              <h3 className="text-xl font-bold text-gray-900 mt-2 mb-3">Competitive Analysis</h3>
              <p className="text-gray-700 leading-relaxed">
                Four competitors audited across the same four pain points from research: route discoverability, mobile experience, pricing flexibility, and trust signals at checkout. FlixBus emerged as the north star.
              </p>
            </div>

            {/* Phase 05 */}
            <div className="bg-stone-50 border-l-4 border-rose-500 rounded-r-xl p-6">
              <span className="text-rose-600 font-semibold tracking-wider text-sm uppercase">Phase 05</span>
              <h3 className="text-xl font-bold text-gray-900 mt-2 mb-3">Wireframing</h3>
              <p className="text-gray-700 leading-relaxed">
                Low-fidelity grayscale frames in Figma — no colours, no final copy, no distractions. Structure and information hierarchy only. This kept stakeholder feedback focused on flow, not aesthetics.
              </p>
            </div>

            {/* Phase 06 → 07 */}
            <div className="bg-stone-50 border-l-4 border-rose-500 rounded-r-xl p-6">
              <span className="text-rose-600 font-semibold tracking-wider text-sm uppercase">{"Phase 06 → 07"}</span>
              <h3 className="text-xl font-bold text-gray-900 mt-2 mb-3">{"Usability Testing → Visual Design"}</h3>
              <p className="text-gray-700 leading-relaxed">
                The same 5 participants returned for 45-minute moderated sessions — 6 tasks, full booking journey. Visual design was the last layer added, not the first. Every design decision had a job to do.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Phase 1: UX Audit */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-rose-100 rounded-full flex items-center justify-center">
              <Search className="w-5 h-5 text-rose-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Phase 1: UX Audit</h2>
          </div>
          
          <p className="text-lg text-gray-700 mb-8 max-w-4xl">
            Before touching any data, I conducted a thorough audit of the existing website to identify friction points through the lens of usability heuristics and booking flow analysis.
          </p>

          {/* PET Framework Audit */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-tfaIDmVPWjkWrmJrKaQbTO9AydL7wa.png"
              alt="PET Framework Audit Results - 4 Critical Issues, 8 Needs Attention, 1 Working Well"
              width={1200}
              height={300}
              className="w-full h-auto"
            />
          </div>

          {/* Audit Findings */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-NAxID2h9WczW3g0j5Ir4doFt5IaWkq.png"
              alt="Audit Findings covering Conversion Points, Channel Strategy, Commitment & Momentum, Pressure Tactics, Core Objective, Trust Architecture, and more"
              width={1200}
              height={800}
              className="w-full h-auto"
            />
          </div>

          <div className="mt-8 bg-rose-50 border border-rose-200 rounded-xl p-6">
            <p className="text-gray-700">
              <strong>Key Finding:</strong> The core problem was clear: Firefly had a solid product and competitive pricing, but the booking experience was getting in the way. The main CTA on route pages pointed to the homepage instead of a booking flow, and the handoff between the marketing site and external booking system felt like two completely separate products.
            </p>
          </div>
        </div>
      </section>

      {/* Phase 2: Analytics */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-rose-100 rounded-full flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-rose-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Phase 2: Google Analytics</h2>
          </div>
          
          <p className="text-lg text-gray-700 mb-8 max-w-4xl">
            Google Analytics data added quantitative weight to the audit findings. The data revealed critical insights about user behavior.
          </p>

          <div className="bg-gray-50 rounded-xl shadow-lg overflow-hidden mb-8">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-4wxu5ra7Yyg76pl5H1dU4Qu0kXpCRY.png"
              alt="Analytics Charts showing Ticket Purchases by Regional City and Purchases & Revenue by City"
              width={1200}
              height={400}
              className="w-full h-auto"
            />
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-red-50 border border-red-200 rounded-xl p-6">
              <TrendingUp className="w-8 h-8 text-red-600 mb-3" />
              <h4 className="font-semibold text-gray-900 mb-2">0.29% Conversion</h4>
              <p className="text-sm text-gray-600">For Shepparton alone: 2,397 page views dropped to just 7 completed purchases</p>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
              <Users className="w-8 h-8 text-amber-600 mb-3" />
              <h4 className="font-semibold text-gray-900 mb-2">Regional Drop-off</h4>
              <p className="text-sm text-gray-600">Regional Victorian users had disproportionately high bounce rates compared to metro visitors</p>
            </div>
            <div className="bg-rose-50 border border-rose-200 rounded-xl p-6">
              <AlertCircle className="w-8 h-8 text-rose-600 mb-3" />
              <h4 className="font-semibold text-gray-900 mb-2">Mobile Struggle</h4>
              <p className="text-sm text-gray-600">Mobile conversion rates were substantially lower than desktop despite being the majority of traffic</p>
            </div>
          </div>
        </div>
      </section>

      {/* Phase 3: User Research */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-rose-100 rounded-full flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-rose-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Phase 3: User Research</h2>
          </div>
          
          <p className="text-lg text-gray-700 mb-8 max-w-4xl">
            I recruited 5 regional travellers and conducted 30-minute semi-structured interviews via Google Meet, using a discussion guide built around the booking journey.
          </p>

          {/* User Interview Screenshot */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-eyc15bnbNQfS53xQUlD9Gqgs6xrS0v.png"
              alt="User Interview via Google Meet with 6 participants including Sarah Harmony, Tom Zachary, Marcus Walter, Anika Peterson, Chris Shan D'Rozario, and Priya Mariam"
              width={1400}
              height={700}
              className="w-full h-auto"
            />
          </div>

          {/* User Research Quotes */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-yWpP9B7ZNxg7uKSmov6zWi1rzw0VGa.png"
              alt="What users actually told us - 4 key themes: Route Visibility, Mobile Experience, Price Flexibility, and Trust at Checkout with direct quotes from participants"
              width={1400}
              height={500}
              className="w-full h-auto"
            />
          </div>

          {/* User Personas */}
          <h3 className="text-2xl font-bold text-gray-900 mb-6">User Personas</h3>
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-lfgdOJJybDak7EhQWytS4rucecVWnK.png"
              alt="User Personas - Sarah (unaware regional), Marcus (mobile-first student), Tom (cautious first-timer), Priya (flexible deal-hunter), and Anika (anxious occasional)"
              width={1400}
              height={900}
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* Phase 4: Competitive Analysis */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-rose-100 rounded-full flex items-center justify-center">
              <Target className="w-5 h-5 text-rose-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Phase 4: Competitive Analysis</h2>
          </div>
          
          <p className="text-lg text-gray-700 mb-8 max-w-4xl">
            I audited four competitors across the same four pain points that came out of research: route discoverability, mobile experience, pricing flexibility, and trust signals at checkout.
          </p>

          <div className="bg-gray-50 rounded-xl shadow-lg overflow-hidden">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Y0W52ruJaAb5fFHFvLxFfceh8FsFfX.png"
              alt="Competitive Analysis comparing Firefly Express, Greyhound AU, V/Line, FlixBus, and Skyscanner across Route Visibility, Mobile Experience, Flexible Pricing, and Trust at Checkout"
              width={1400}
              height={800}
              className="w-full h-auto"
            />
          </div>

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="bg-green-50 border border-green-200 rounded-xl p-6">
              <h4 className="font-semibold text-gray-900 mb-2">FlixBus - The North Star</h4>
              <p className="text-sm text-gray-600">Visual route map on homepage, fares across multiple dates, cancellation terms inline. Everything users wanted already exists.</p>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
              <h4 className="font-semibold text-gray-900 mb-2">Key Insight</h4>
              <p className="text-sm text-gray-600">The bar isn&apos;t set by your category. It&apos;s set by the best thing users have touched (Skyscanner).</p>
            </div>
          </div>
        </div>
      </section>

      {/* Phase 5: Wireframing */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-rose-100 rounded-full flex items-center justify-center">
              <Palette className="w-5 h-5 text-rose-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Phase 5: Wireframing</h2>
          </div>
          
          <p className="text-lg text-gray-700 mb-8 max-w-4xl">
            I worked in Figma, starting with low-fidelity grayscale frames focused purely on layout and information hierarchy. No colours, no final copy, no distractions.
          </p>

          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-dmaseqoHPhq0CCvgafzqVeuxJqil8o.png"
              alt="Wireframes showing 4 screens: Homepage with booking widget, Desktop search results with filters and expandable cards, Mobile search results with fare comparison, and Seat selection + checkout"
              width={800}
              height={2000}
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* Phase 6: Usability Testing */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-rose-100 rounded-full flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-rose-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Phase 6: Usability Testing</h2>
          </div>
          
          <p className="text-lg text-gray-700 mb-8 max-w-4xl">
            I brought back the same five participants and ran 45-minute moderated sessions in Figma prototype mode. Six tasks, full booking journey. The goal wasn&apos;t to validate the designs — it was to break them.
          </p>

          <div className="bg-gray-50 rounded-xl shadow-lg overflow-hidden mb-8">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-SodUJld06PQtQ7BVMUxme3cIKdx7Qd.png"
              alt="Usability Testing Results - 6 tasks with observations and fixes covering finding routes, cheapest dates, fare types, seat selection, cancellation policy, and excess baggage"
              width={1200}
              height={1600}
              className="w-full h-auto"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-green-50 border border-green-200 rounded-xl p-6">
              <h4 className="font-semibold text-green-800 mb-4">What Worked Straight Away</h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  Homepage widget needed no explanation
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  Seat selection was intuitive for all participants
                </li>
              </ul>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-xl p-6">
              <h4 className="font-semibold text-red-800 mb-4">Critical Failure</h4>
              <p className="text-sm text-gray-700">
                Zero out of five participants found the cancellation policy without leaving the checkout page. Anika and Tom said they would have abandoned the booking.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Phase 7: Visual Design */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-rose-100 rounded-full flex items-center justify-center">
              <Palette className="w-5 h-5 text-rose-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Phase 7: Visual Design</h2>
          </div>
          
          <p className="text-lg text-gray-700 mb-8 max-w-4xl">
            With structure validated and usability findings resolved, visual design was the last layer to add — not the first. Every colour, typographic choice, and component decision had a job to do.
          </p>

          {/* Design System */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-TDbvAwSwERjeSZXSr3BIuYZGRALQKq.png"
              alt="Design System showing Color Palette, Typography Scale, Core Components, Trust Strip, Trip Card, and Before vs After comparison"
              width={900}
              height={1200}
              className="w-full h-auto"
            />
          </div>

          <h3 className="text-2xl font-bold text-gray-900 mb-4">Final Designs</h3>
          
          <a 
            href="https://www.figma.com/proto/PDLrz0gcWhYHhXO7O4ATz5/Untitled?node-id=1-2&t=RI01vXRZnE7UuTe6-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A2"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-rose-600 hover:text-rose-700 font-medium mb-6 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            </svg>
            View Interactive Prototype
          </a>
          
          {/* Final Designs Grid */}
          <div className="space-y-8">
            {/* Homepage */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-5Ky0C6GPfmQVRHeziXBp3ec6lXAHS1.png"
                alt="Final Homepage Design with hero, booking widget, trust badges, destinations, testimonials, and 3-step journey"
                width={700}
                height={1800}
                className="w-full h-auto"
              />
            </div>

            {/* Search Results */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-vkeweb4EJGUxCMlVnGXfWTA3RsaXAQ.png"
                alt="Search Results Page with filters, route map, timetable, and trip cards"
                width={700}
                height={2000}
                className="w-full h-auto"
              />
            </div>

            {/* Seat Selection */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-gDMVrmD1zioJ3bau21xBy6wms0PTLJ.png"
                alt="Seat Selection page with seat map, legend, passenger details, add-ons, and payment options"
                width={700}
                height={2200}
                className="w-full h-auto"
              />
            </div>

            {/* Payment */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-o7WnTXIvpCdWPosKucyckQt2MJx6rR.png"
                alt="Payment Details page with contact info, card payment, digital wallets, and order summary"
                width={900}
                height={1200}
                className="w-full h-auto"
              />
            </div>

            {/* Booking Confirmation */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Xp5E718xqM1FhLFtXJhHHQsMbHkzl3.png"
                alt="Booking Confirmation page with ticket details, QR code, and destination content"
                width={700}
                height={2000}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Outcomes */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Key Design Shifts</h2>
          
          <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl p-8">
            <p className="text-lg text-gray-700 mb-6">
              The most important shift isn&apos;t visual — it&apos;s structural. The redesign:
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-rose-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">Moves the most important action (booking) to where users land</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-rose-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">Surfaces the information users need (routes, prices, trust) where they need it</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-rose-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">Removes every barrier that the original site placed between a user and completing a booking</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-rose-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">Adds inline trust strip with specific cancellation terms directly above the pay button</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section className="py-16 bg-[#1a1a1a]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-[#c45c3e] font-semibold tracking-wider text-sm uppercase">Outcomes</span>
            <div className="flex-1 h-px bg-[#c45c3e]"></div>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-serif">What the redesign delivered</h2>
          
          <p className="text-lg text-gray-300 mb-12 max-w-4xl">
            The redesign is currently being built in Webflow. Usability testing round two — conducted with the same five participants on the final prototype — showed measurable improvement across every task in the booking flow.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {/* Metric Card 1 */}
            <div className="bg-[#2a2a2a] rounded-xl p-8 border border-[#3a3a3a]">
              <div className="text-5xl font-light text-[#c45c3e] mb-4 font-serif italic">5/5</div>
              <p className="text-gray-300 text-sm leading-relaxed">
                Participants completed the full booking flow end-to-end without assistance in round two usability testing
              </p>
            </div>

            {/* Metric Card 2 */}
            <div className="bg-[#2a2a2a] rounded-xl p-8 border border-[#3a3a3a]">
              <div className="text-5xl font-light text-[#c45c3e] mb-4 font-serif italic">5/5</div>
              <p className="text-gray-300 text-sm leading-relaxed">
                Participants located the cancellation policy before reaching checkout — up from 0/5 in round one
              </p>
            </div>

            {/* Metric Card 3 */}
            <div className="bg-[#2a2a2a] rounded-xl p-8 border border-[#3a3a3a]">
              <div className="text-5xl font-light text-[#c45c3e] mb-4 font-serif italic">0</div>
              <p className="text-gray-300 text-sm leading-relaxed">
                Participants expressed intent to abandon during the redesigned checkout flow — compared to 2 in round one
              </p>
            </div>
          </div>

          <div className="border-t border-[#c45c3e] pt-8">
            <p className="text-gray-400 italic text-sm max-w-4xl">
              Post-launch conversion and revenue data will be tracked via Google Analytics once the Webflow build goes live. Baseline metrics — including the 0.29% Shepparton conversion rate — are documented for post-launch comparison.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-br from-rose-100 via-pink-50 to-red-50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-6 text-gray-900">Want to Discuss This Project?</h2>
          <p className="text-xl text-gray-600 mb-8">
            I&apos;m always excited to chat about end-to-end UX processes and how research-driven design can transform business outcomes.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="https://www.linkedin.com/in/chris-shan-d-rozario/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 bg-rose-500 text-white font-semibold rounded-lg hover:bg-rose-600 transition-colors"
            >
              Let&apos;s Connect
            </Link>
            <Link
              href="https://medium.com/@chrisshand27/travel-booking-end-to-end-ux-case-study-0dcbdcab0866"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 bg-white text-rose-600 font-semibold rounded-lg hover:bg-gray-50 transition-colors border border-rose-200"
            >
              Read on Medium
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-gray-400">&copy; 2026 Chris Shan D&apos;Rozario. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
