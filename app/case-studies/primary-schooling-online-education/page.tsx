import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Target, Users, Search, Lightbulb, Palette } from "lucide-react"

export default function PrimarySchoolingOnlineEducationCaseStudy() {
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
      <section className="bg-gradient-to-br from-blue-50 to-purple-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">Primary Schooling Online Education System</h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Seamless online learning platform for primary school students - Creating a mobile application that's
              sensitive and appealing to young learners
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <span className="bg-white px-4 py-2 rounded-full text-gray-700 shadow-sm">UX Research</span>
              <span className="bg-white px-4 py-2 rounded-full text-gray-700 shadow-sm">User Personas</span>
              <span className="bg-white px-4 py-2 rounded-full text-gray-700 shadow-sm">Task Flows</span>
              <span className="bg-white px-4 py-2 rounded-full text-gray-700 shadow-sm">Wireframes</span>
            </div>
          </div>

          {/* Project Status Notice */}
          
        </div>
      </section>

      {/* Overview */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Overview</h2>
          <div className="bg-blue-50 rounded-xl p-8 mb-8">
            <p className="text-lg text-gray-700 leading-relaxed">
              Finding an easier way to enhance the online learning experience among elementary schoolers and their
              teachers. The aim was to observe the struggles children and teachers face while taking an online class,
              understand the hidden complexity of the current system, their expectations, and suggestions for
              enhancement.
            </p>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-center mb-8">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mr-4">
              <Target className="w-6 h-6 text-red-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Problem Statement</h2>
          </div>

          <div className="bg-red-50 rounded-xl p-8">
            <p className="text-lg text-gray-700 leading-relaxed">
              Create a mobile application from the perspective of a student attending an online class. Make it sensitive
              and appealing to the little ones.
            </p>
          </div>
        </div>
      </section>

      {/* Design Process */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">My Design Process</h2>
          <div className="flex justify-center mb-12">
            <Image
              src="/images/primary-education-design-process.png"
              alt="Design Process: Design Strategy → User Persona → User Research → Task Analysis → Solutions → Wireframing → Usability Testing"
              width={1200}
              height={200}
              className="w-full max-w-5xl h-auto"
            />
          </div>
        </div>
      </section>

      {/* Design Strategy */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Design Strategy</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Executive Intent</h3>
              <p className="text-gray-700">Increase sales, Increase ROI</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Market Segments</h3>
              <p className="text-gray-700">Children in grades 1–4 (aged 5–11), their teachers</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">General Tasks</h3>
              <p className="text-gray-700">Attend class, appear for exams</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Critical Success Factors</h3>
              <p className="text-gray-700">
                Students should interactively attend the class, and understand concepts clearly
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* User Research */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-center mb-8">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
              <Search className="w-6 h-6 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">User Research</h2>
          </div>

          <p className="text-lg text-gray-700 mb-8 leading-relaxed">
            I conducted user interviews with a few primary schoolers and their teachers to understand their pain points
            and expectations from an online learning platform.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-green-50 rounded-xl p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">
                Interview Questions for Students (Grades 1–4)
              </h3>
              <ul className="space-y-3 text-gray-700 text-sm">
                <li>• How excited are you about attending online classes?</li>
                <li>• How eager are you to participate in the class?</li>
                <li>• What is the most liking and disliking part of attending an online class?</li>
                <li>• What would you do when you miss a class/ be absent from a class?</li>
                <li>• Do you understand the assignments and homework given to you?</li>
                <li>• How do you clear the doubts for the same?</li>
                <li>• How do you submit your class assignments?</li>
                <li>• How much time do you spend interacting with teachers and other students?</li>
                <li>• Do you understand clearly what the teacher teaches?</li>
                <li>• What do you do when you get bored during the class?</li>
                <li>• What do you like/dislike about using the current application?</li>
              </ul>
            </div>

            <div className="bg-blue-50 rounded-xl p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">
                Interview Questions for Primary School Teachers
              </h3>
              <ul className="space-y-3 text-gray-700 text-sm">
                <li>• What is the most important aspect you need when taking an online class?</li>
                <li>• Were you able to effectively take classes online?</li>
                <li>• Do you prefer online or taking direct classes from school?</li>
                <li>• Are you able to take care of each individual child?</li>
                <li>• Do the children understand what's being taught?</li>
                <li>• Do the students score more marks while in online sessions?</li>
                <li>• How often do students be absent during online classes?</li>
                <li>• How do you keep track of students who have missed classes?</li>
                <li>• How are you handling the assignments and exams?</li>
                <li>• How do you retake a class for those students who have missed?</li>
                <li>• What are the biggest complaints you heard from parents?</li>
                <li>• What do you think you might need, that will make your work easy?</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* User Personas */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center mb-8">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-4">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">User Personas</h2>
          </div>

          <p className="text-lg text-gray-700 mb-12 leading-relaxed max-w-3xl">
            Most of the students found the online experience not engaging and interactive. The teachers wanted to make
            the teaching experience fun and engaging as well. I collected information from interview questions,
            understanding their pain points, and created user personas.
          </p>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Student Persona */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <Image
                src="/images/primary-education-student-persona.png"
                alt="Joey Paul - Student Persona: 7-year-old 2nd Grade Student with goals, needs, frustrations, and UX requirements"
                width={600}
                height={400}
                className="w-full h-auto"
              />
              <div className="p-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Student Persona - Joey Paul</h4>
                <p className="text-gray-600 text-sm">
                  7-year-old 2nd grade student who loves to learn science and maths. He wants to show his friends that
                  he has learned something new and wants to be the best boy in class.
                </p>
              </div>
            </div>

            {/* Teacher Persona */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <Image
                src="/images/primary-education-teacher-persona.png"
                alt="Mariam - Teacher Persona: Primary School Teacher with teaching goals, technology needs, and classroom management challenges"
                width={600}
                height={400}
                className="w-full h-auto"
              />
              <div className="p-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Teacher Persona - Mariam</h4>
                <p className="text-gray-600 text-sm">
                  Primary school teacher who wants to make learning fun and interactive, incorporate more media and arts
                  into teaching, but faces challenges with digital storage and limited resources.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* User Scenarios */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">User Scenarios</h2>
          <p className="text-lg text-gray-700 mb-8 leading-relaxed">
            After interviewing the users, I came up with mainly two scenarios that represent typical user journeys.
          </p>

          <div className="space-y-8">
            <div className="bg-blue-50 rounded-xl p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Scenario 1: Joey's Learning Journey</h3>
              <p className="text-gray-700 leading-relaxed">
                Joey is a smart and intelligent boy. He loves going to school and having fun with his friends. He scores
                an A+ Grade in almost all of his subjects. His favorite subjects are Maths and Science. He uses an old
                phone to attend the online class. There is no constant internet connectivity in his locality due to
                frequent power failures. Joey's father just lost his job and is searching for another job.
              </p>
            </div>

            <div className="bg-green-50 rounded-xl p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Scenario 2: Mariam's Teaching Challenge</h3>
              <p className="text-gray-700 leading-relaxed">
                Mariam loves to teach and she's most happy when all of her students are attentive and responsive to her.
                She tries to mix fun elements during her teaching sessions, to reduce the boredom of students. Mariam
                recently purchased a few books from the bookstore and other resources that she found might help the
                students in their learning. She has a low storage space in her phone and is not aware of how to use the
                cloud service.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Task Flows */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center mb-8">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mr-4">
              <Lightbulb className="w-6 h-6 text-orange-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Task Flows</h2>
          </div>

          <p className="text-lg text-gray-700 mb-12 leading-relaxed max-w-3xl">
            In a mobile application, when the task flow matches the user's mental model, then the design is likely to be
            successful. The task flows come from user scenarios and are designed in a way that meets the expectations of
            the users.
          </p>

          <div className="space-y-12">
            {/* Student Task Flow */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-xl font-semibold text-gray-900">Student Task Flow</h3>
                <p className="text-gray-600 text-sm mt-2">
                  Complete journey from checking class schedule to completing assignments and getting help from teachers
                </p>
              </div>
              <Image
                src="/images/primary-education-student-taskflow.png"
                alt="Student Task Flow: Start → Check class schedule → Attend Class → Handle doubts → Complete homework/assignments"
                width={1000}
                height={600}
                className="w-full h-auto"
              />
            </div>

            {/* Teacher Task Flow */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-xl font-semibold text-gray-900">Teacher Task Flow</h3>
                <p className="text-gray-600 text-sm mt-2">
                  Complete workflow from scheduling classes to conducting sessions and managing student assignments
                </p>
              </div>
              <Image
                src="/images/primary-education-teacher-taskflow.png"
                alt="Teacher Task Flow: Start → Schedule class/assignments → Book time slot → Conduct class → Engage students → Check assignments"
                width={1000}
                height={600}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Wireframes */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center mb-8">
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mr-4">
              <Palette className="w-6 h-6 text-gray-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Wireframes</h2>
          </div>

          <p className="text-lg text-gray-700 mb-12 leading-relaxed max-w-3xl">
            The task flows are now well structured and reflect the user's mental model. Now it's time to convert those
            task flows into wireframes that provide a clear structure for the mobile application.
          </p>

          <div className="space-y-12">
            {/* Student Interface Wireframes */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-xl font-semibold text-gray-900">Student Interface Wireframes</h3>
                <p className="text-gray-600 text-sm mt-2">
                  Home screen, class schedule, live class interface, and classroom management for students
                </p>
              </div>
              <Image
                src="/images/primary-education-wireframes-1.png"
                alt="Student Interface Wireframes: Home screen with class schedule, live class interface, and classroom view"
                width={1200}
                height={600}
                className="w-full h-auto"
              />
            </div>

            {/* Tasks and Communication Wireframes */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-xl font-semibold text-gray-900">Tasks and Communication Wireframes</h3>
                <p className="text-gray-600 text-sm mt-2">
                  Assignment management, task tracking, and teacher-student communication interface
                </p>
              </div>
              <Image
                src="/images/primary-education-wireframes-2.png"
                alt="Tasks and Communication Wireframes: Assignment tracking, pending tasks, and chat interface with teachers"
                width={1200}
                height={600}
                className="w-full h-auto"
              />
            </div>
          </div>

          <div className="mt-12 bg-gray-50 rounded-xl p-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Key Wireframe Features</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className="text-gray-700">
                    <strong>Child-Friendly Interface:</strong> Large buttons, simple navigation, and colorful design
                    elements
                  </span>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className="text-gray-700">
                    <strong>Class Management:</strong> Easy access to live classes, schedules, and subject organization
                  </span>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className="text-gray-700">
                    <strong>Interactive Elements:</strong> "I have a doubt" button and voice message capabilities
                  </span>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className="text-gray-700">
                    <strong>Assignment Tracking:</strong> Clear task management with due dates and submission status
                  </span>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className="text-gray-700">
                    <strong>Teacher Communication:</strong> Direct chat interface for questions and support
                  </span>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className="text-gray-700">
                    <strong>Visual Feedback:</strong> Progress indicators and status updates for completed tasks
                  </span>
                </div>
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
              I've made the best possible feasible solution for the primary school kids, to have a smooth online class.
              I've conducted prototype usability testing with the given wireframes with a few of the kids and have
              reiterated the wireframes that match their mental model.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              This project demonstrates a comprehensive UX research and design process, from understanding user needs to
              creating wireframes that address the specific challenges of online learning for young students and their
              teachers.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 text-center shadow-sm">
              <div className="text-2xl font-bold text-blue-600 mb-2">Child-Centered</div>
              <div className="text-gray-600 text-sm">Design Approach</div>
            </div>
            <div className="bg-white rounded-xl p-6 text-center shadow-sm">
              <div className="text-2xl font-bold text-green-600 mb-2">Comprehensive</div>
              <div className="text-gray-600 text-sm">User Research</div>
            </div>
            <div className="bg-white rounded-xl p-6 text-center shadow-sm">
              <div className="text-2xl font-bold text-purple-600 mb-2">Wireframe</div>
              <div className="text-gray-600 text-sm">Stage Complete</div>
            </div>
          </div>
        </div>
      </section>

      {/* Next Steps */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">What's Next?</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            This project showcases my ability to conduct thorough user research with children and teachers, create
            detailed personas, and design intuitive wireframes for educational technology solutions.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild className="bg-blue-600 hover:bg-blue-700">
              <Link href="/#work">View More Projects</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/#about">About My Process</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
