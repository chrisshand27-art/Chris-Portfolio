import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export default function CarLocatingAppCaseStudy() {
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
      <section className="bg-gradient-to-br from-gray-50 to-blue-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">Car Locating App</h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              A UX Evolution from Challenge to Solutions: Building a mobile application for IT firm employees to quickly
              and easily find their car in a busy, noisy parking lot.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <span className="bg-white px-4 py-2 rounded-full text-gray-700 shadow-sm">UX Research</span>
              <span className="bg-white px-4 py-2 rounded-full text-gray-700 shadow-sm">UI Design</span>
              <span className="bg-white px-4 py-2 rounded-full text-gray-700 shadow-sm">Prototyping</span>
              <span className="bg-white px-4 py-2 rounded-full text-gray-700 shadow-sm">Usability Testing</span>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Problem Statement</h2>
          <div className="bg-red-50 rounded-xl p-8 mb-8">
            <p className="text-lg text-gray-700 leading-relaxed">
              There’s been a lot of noise pollution around the office because employees use their car alarms to find
              their cars in the parking lot. Help our employees find their cars without making any noise.
            </p>
          </div>

          <div className="bg-blue-50 rounded-xl p-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Hypothesis</h3>
            <p className="text-lg text-gray-700 leading-relaxed">
              Employees should be able to quickly track and locate their cars without creating noise.
            </p>
          </div>
        </div>
      </section>

      {/* UX Process Overview */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">The UX Process Overview</h2>
          <p className="text-lg text-gray-600 text-center mb-12 max-w-3xl mx-auto">
            A Design Strategy is a detailed plan to line up a company’s brand with the desired user experience at every
            customer touchpoint. Ideally, this plan should be in place before even the design begins.
          </p>
        </div>
      </section>

      {/* Design Strategy */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Design Strategy</h2>
          <div className="bg-white border border-gray-200 rounded-xl p-8">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Market Segments</h3>
                <p className="text-gray-700">Working IT employees</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">General Tasks</h3>
                <p className="text-gray-700">Park Car, Find Car</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Technology</h3>
                <p className="text-gray-700">RFID, NFC, QR Code, Smartphone, AI Camera, Geo-fencing</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Critical Success Factors</h3>
                <p className="text-gray-700">Easily locate a car from a large dense parking area</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* User Profile */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">User Profile</h2>
          <div className="bg-white border border-gray-200 rounded-xl p-8">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Language</h3>
                <p className="text-gray-700">English & multilingual</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">General Education</h3>
                <p className="text-gray-700">Graduation & above</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Domain Expertise</h3>
                <p className="text-gray-700">High</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Age Group</h3>
                <p className="text-gray-700">20–58</p>
              </div>
              <div className="col-span-2">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Expectations</h3>
                <p className="text-gray-700">Ease of use, Efficient, Effective, Memorable</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Task Profile */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Task Profile</h2>
          <div className="bg-white border border-gray-200 rounded-xl p-8">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Tasks</h3>
                <p className="text-gray-700">Park, Track & Locate Car</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Environment Profile</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Location: Indoor & Outdoor</li>
                  <li>• Geography: Urban, IT Spaces</li>
                  <li>• Workspace: Office</li>
                  <li>• Lighting: Bright, dim</li>
                  <li>• Sound: Medium to high</li>
                  <li>• Device: smartphone</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* User Persona */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">User Persona</h2>
          <p className="text-lg text-gray-700 mb-12 text-center max-w-3xl mx-auto">
            Collecting the information from user tasks and environmental profiles, I created a user persona.
          </p>
          <div className="flex justify-center">
            <Image
              src="/images/raphael-paul-persona.png"
              alt="Raphael Paul - Software Engineer Persona"
              width={1000}
              height={600}
              className="w-full max-w-4xl h-auto rounded-xl shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Interview Questions */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Interview Questions</h2>
          <p className="text-lg text-gray-700 mb-8 leading-relaxed">
            Based on this Persona, I have interviewed a few IT professionals who commute to the office by their own
            vehicle.
          </p>
          <div className="bg-white border border-gray-200 rounded-xl p-8">
            <ul className="space-y-3 text-gray-700">
              <li>• How often do you take your car to the office?</li>
              <li>• How many cars do you use for commuting?</li>
              <li>• What blocks you from parking the car in the office parking lot?</li>
              <li>• Can u tell me about your experience in parking the car?</li>
              <li>• What problems do you face while, a. Parking the car? b. Locating your car?</li>
              <li>• How long does it take to locate your car from the parking lot?</li>
              <li>• What are your feelings about finding the car after getting back from work?</li>
              <li>• How many times during office hours do you take the car outside?</li>
              <li>• What kind of support do you require when parking the car?</li>
              <li>• What’s the most important thing that will make you park the car in the parking lot?</li>
              <li>• What's the feeling when you locate your car?</li>
              <li>• How can we improvise this experience?</li>
            </ul>
          </div>
        </div>
      </section>

      {/* User Scenarios */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">User Scenarios</h2>
          <p className="text-lg text-gray-700 mb-8 leading-relaxed">
            After interviewing the users, I came up with mainly two scenarios.
          </p>
          <div className="bg-white border border-gray-200 rounded-xl p-8 space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Scenario 1</h3>
              <p className="text-gray-700 leading-relaxed">
                Raphael is likely to miss a deadline in the office. Today he was even late to reach the office and had
                quickly parked his car in the parking lot. Unfortunately, he missed the deadline and got fired by his
                manager. To get some relief, he thought of visiting a close friend of his. He then reaches the parking
                lot but forgot where he had parked. Frustrated and nervous, he wanted some peace of mind to find his car
                without having to search for it.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Scenario 2</h3>
              <p className="text-gray-700 leading-relaxed">
                Today is Friday and Raphael is planning to travel to his hometown 100 km away. In the morning he parks
                his car in the office parking lot. By evening he plans to drive his car to the railway station and then
                board the pre-booked train at 6 PM. As it's Friday, and the traffic is pretty heavy, Raphael needs to
                quickly locate his car from the parking lot and drive to the railway station.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Task Flow */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Task Flow</h2>
          <p className="text-lg text-gray-700 mb-8 leading-relaxed">
            Taking account of the emergency and ease of use in finding the car from the parking lot. I have wired out a
            task flow that is pretty simple as a piece of cake. Remember this task flow should not be as cumbersome as
            it might increase the stress of the employees.
          </p>
          <div className="flex justify-center bg-white rounded-xl p-8 shadow-sm">
            <Image
              src="/images/task-flow-diagram.png"
              alt="Task Flow Diagram for Car Locating App"
              width={1000}
              height={200}
              className="w-full max-w-3xl h-auto"
            />
          </div>
        </div>
      </section>

      {/* Task Prioritization */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Task Prioritization</h2>
          <p className="text-lg text-gray-700 mb-8 leading-relaxed">
            Getting in all the information, my next job is to prioritize the task in a Frequency vs Importance Graph.
          </p>
          <div className="flex justify-center bg-white rounded-xl p-8 shadow-sm">
            <Image
              src="/images/task-prioritization-graph.png"
              alt="Task Prioritization: Frequency vs Importance Graph"
              width={800}
              height={600}
              className="w-full max-w-2xl h-auto"
            />
          </div>
        </div>
      </section>

      {/* Solutions & Navigation Flow */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Solutions & Navigation Flow</h2>
          <p className="text-lg text-gray-700 mb-8 leading-relaxed">
            Considering the above scenarios, I came up with a couple of solutions. All these solutions are incorporated
            using a GPS location tracker & Augmented Reality.
          </p>

          <div className="space-y-12">
            {/* Solution 1 */}
            <div className="bg-white border border-gray-200 rounded-xl p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Solution 1: Park worry-free and go (Using RFID Tags)
              </h3>
              <p className="text-gray-700 mb-6 leading-relaxed">
                The user need not take any effort in recording the parking slot. Each parking lot can be placed with an
                RFID Reader. When a car gets parked on the parking slot, the RFID reader reads the RFID tag on the car
                and sends the parking lot info to the employee's mobile app automatically. The employee does not have to
                open the app to record this information. Upon the return of the employee, He can simply open the app and
                track the location of the car. They can either use GPS track or use Augmented Reality to guide and
                locate their car.
              </p>
              <div className="flex justify-center space-x-4 mb-6">
                <Image
                  src="/images/rfid-illustration.png"
                  alt="RFID Illustration for Car Parking"
                  width={400}
                  height={250}
                  className="h-auto rounded-lg"
                />
                <Image
                  src="/images/rfid-solution-screens.png"
                  alt="RFID Solution Mobile Screens"
                  width={400}
                  height={250}
                  className="h-auto rounded-lg"
                />
              </div>
            </div>

            {/* Solution 2 */}
            <div className="bg-white border border-gray-200 rounded-xl p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Solution 2: Park, swipe, and go (Using NFCs of Employee ID Card)
              </h3>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Each parking slot needs to have an NFC card reader. When the employee parks the car, he needs to swipe
                his ID card and the information about the parking slot is sent to his mobile app. Upon the return of the
                employee, he can simply open the app and track the location of the car.
              </p>
              <div className="flex justify-center">
                <Image
                  src="/images/nfc-swipe-illustration.png"
                  alt="NFC Swipe Illustration for Parking"
                  width={400}
                  height={250}
                  className="h-auto rounded-lg"
                />
              </div>
            </div>

            {/* Solution 3 */}
            <div className="bg-white border border-gray-200 rounded-xl p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Solution 3: Park, scan, and go (QR Code Scan)
              </h3>
              <p className="text-gray-700 leading-relaxed">
                An employee drives into the Car Park and parks his car. The employee opens the app and scans the QR code
                in the car park slot. The car park slot information is then saved in the app.
              </p>
            </div>

            {/* Solution 4 */}
            <div className="bg-white border border-gray-200 rounded-xl p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Solution 4: Park anywhere and go (Intelligent Camera Systems & geo-fencing)
              </h3>
              <p className="text-gray-700 mb-6 leading-relaxed">
                a. Intelligent AI Camera
                <br />
                b. Geo-fencing to detect entry and exit
                <br />
                Assuming that the user has his phone with him. An AI-based camera needs to be installed in the slot and
                a geofencing system is mapped for the entire parking building area. When the employee arrives in the
                slot, the AI camera reads the car number, identifies whose car it is, gets the GPS location of the car,
                and sends the park slot info to the employee owing that car, to the mobile app. Upon the arrival of the
                employee near the parking area building, the geo-fence detects the user and guides the user to the car
                park slot. Either through GPS Map or through AR.
              </p>
            </div>
          </div>

          {/* Wireframes */}
          <div className="mt-12">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Wireframes</h3>
            <div className="space-y-8">
              <div className="bg-white rounded-xl p-8 shadow-sm">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Park Slot & Profile Screens</h4>
                <Image
                  src="/images/park-slot-profile-screens.png"
                  alt="Park Slot and Profile Screens Wireframes"
                  width={1200}
                  height={600}
                  className="w-full rounded-lg shadow-md"
                />
                <p className="text-sm text-gray-600 mt-4">
                  Wireframes for the Park Slot and User Profile sections of the app.
                </p>
              </div>
              <div className="bg-white rounded-xl p-8 shadow-sm">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Find Car & AR Navigation Screens</h4>
                <Image
                  src="/images/find-car-ar-map-screens.png"
                  alt="Find Car and AR Navigation Screens Wireframes"
                  width={1200}
                  height={600}
                  className="w-full rounded-lg shadow-md"
                />
                <p className="text-sm text-gray-600 mt-4">
                  Wireframes for the Find Car feature, including map and augmented reality navigation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Usability Testing */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Usability Testing</h2>
          <p className="text-lg text-gray-700 mb-8 leading-relaxed">
            After the solutions and wireframing were done, a prototype usability testing was tested across a few of the
            users. The prototypes were shared across a few users through invision to test the viability of the design.
            Their feedback was collected and possible modifications also were made to the prototype design.
          </p>
        </div>
      </section>

      {/* Conclusion */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Conclusion</h2>
          <div className="bg-white rounded-xl p-8 shadow-sm mb-8">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              While performing the user interview, I noted down a few pain points and derived a few additional solutions
              for a better parking experience.
            </p>
            <ul className="space-y-3 text-gray-700 mb-6">
              <li>
                • This is to display a huge board in front of the parking building. This board needs to show information
                on the floor numbers where the parking slots are free in real-time.
              </li>
              <li>
                • On arrival at the parking slot, there needs to be a green light indicator above each slot, indicating
                the free parking slots. So that the user does not have to look in search for empty space.
              </li>
              <li>
                • Reducing inefficient way of parking cars, cases when too much space is consumed in parking car where
                actually another car can fit in too.
              </li>
            </ul>
            <p className="text-lg text-gray-700 leading-relaxed">
              This case study brought me additional insights into the pain points and possible solutions that can be
              implemented to make everyone's lives easy.
            </p>
          </div>
        </div>
      </section>

      {/* Next Steps */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">What's Next?</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild className="bg-blue-600 hover:bg-blue-700">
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
