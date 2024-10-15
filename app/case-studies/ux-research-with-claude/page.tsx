import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, MessageSquare, Search, Zap, FileText, Users, AlertTriangle, CheckCircle2, Brain, Lightbulb } from "lucide-react"

export default function UXResearchWithClaudeCaseStudy() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Portfolio</span>
          </Link>
          <div className="text-lg font-light text-gray-600 italic">Chris Shan D&apos; Rozario</div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-100 via-orange-50 to-amber-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">Supercharging UX Research with Claude</h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              How to leverage AI as a research partner to transform weeks of data analysis into hours of strategic insight
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <span className="bg-orange-200/50 text-orange-700 px-4 py-2 rounded-full border border-orange-200">AI</span>
              <span className="bg-amber-200/50 text-amber-700 px-4 py-2 rounded-full border border-amber-200">UX Research</span>
              <span className="bg-orange-200/50 text-orange-700 px-4 py-2 rounded-full border border-orange-200">Claude</span>
              <span className="bg-amber-200/50 text-amber-700 px-4 py-2 rounded-full border border-amber-200">Qualitative Analysis</span>
            </div>
          </div>
          
          {/* Hero Image */}
          <div className="relative aspect-[16/9] max-w-4xl mx-auto rounded-xl overflow-hidden shadow-2xl">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/claude%20ux%20research-lec5dGmJDAYklEpd6PLlyM425gwDxB.png"
              alt="UX Research workspace with Claude - showing user personas, affinity diagrams, and research artifacts"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl p-8 border border-orange-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">UX Research is Changing Fast</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              Not long ago, it was all about hours of interviews, manual note-taking, and painstaking analysis. 
              Today, tools like Claude are reshaping how researchers work, and if you use it right, you can turn 
              a week of tedious data-crunching into an afternoon of high-level strategy.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed font-medium">
              But here&apos;s the key: Claude isn&apos;t a shortcut. It&apos;s a tool. And like any good tool, it works best when you know how to use it.
            </p>
          </div>
        </div>
      </section>

      {/* Section 1: Think of Claude as a Partner */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center mb-8">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mr-4">
              <MessageSquare className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <span className="text-sm font-medium text-orange-600">Tip 1</span>
              <h2 className="text-3xl font-bold text-gray-900">Think of Claude as a Partner, Not a Chatbot</h2>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
              <p className="text-gray-700 mb-6 text-lg">
                Think of Claude as a brilliant, slightly over-eager junior researcher. If you just dump 10 transcripts 
                in and say &quot;summarise this,&quot; you&apos;re going to get shallow, generic fluff.
              </p>
              <p className="text-gray-700 font-medium text-lg">
                Instead, use <span className="text-orange-600">Sequential Prompting</span> and break the work down:
              </p>
            </div>
            
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
              <h3 className="font-semibold text-gray-900 mb-4">Sequential Prompting Steps:</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                    <span className="text-orange-600 font-bold text-sm">1</span>
                  </div>
                  <p className="text-gray-700">Extract every specific pain point from this transcript.</p>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                    <span className="text-orange-600 font-bold text-sm">2</span>
                  </div>
                  <p className="text-gray-700">Now, categorise those into &apos;UI friction&apos; vs &apos;Mental model&apos; issues.</p>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                    <span className="text-orange-600 font-bold text-sm">3</span>
                  </div>
                  <p className="text-gray-700">Identify the three biggest themes.</p>
                </div>
              </div>
              <div className="mt-6 bg-orange-50 rounded-lg p-4">
                <p className="text-sm text-orange-800">
                  By giving Claude a smaller &quot;attention budget&quot; for each task, the quality of the insights skyrockets.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Research Before Talking to Users */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center mb-8">
            <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mr-4">
              <Search className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <span className="text-sm font-medium text-amber-600">Tip 2</span>
              <h2 className="text-3xl font-bold text-gray-900">Do Research Before You Even Talk to Users</h2>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
            <p className="text-lg text-gray-700 mb-6">
              One of the biggest advantages of using Claude is how much groundwork you can do upfront. It is great for:
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-amber-50 rounded-lg p-6 border border-amber-100">
                <div className="flex items-center mb-3">
                  <FileText className="w-5 h-5 text-amber-600 mr-2" />
                  <h4 className="font-semibold text-gray-900">Stress-testing Interview Guides</h4>
                </div>
                <p className="text-gray-700">
                  Ask it to review your questions for leading bias.
                </p>
              </div>
              
              <div className="bg-amber-50 rounded-lg p-6 border border-amber-100">
                <div className="flex items-center mb-3">
                  <Zap className="w-5 h-5 text-amber-600 mr-2" />
                  <h4 className="font-semibold text-gray-900">Fast Heuristic Evaluations</h4>
                </div>
                <p className="text-gray-700">
                  Feed it your wireframes or screenshots and ask it to run a Nielsen heuristic audit. It&apos;ll catch the 
                  obvious friction points (like navigation loops or missing feedback), leaving you more time to focus 
                  on the complex behavioural stuff.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Speed Up Analysis */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center mb-8">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mr-4">
              <Zap className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <span className="text-sm font-medium text-orange-600">Tip 3</span>
              <h2 className="text-3xl font-bold text-gray-900">Speed Up Analysis Without Losing Depth</h2>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 mb-8">
            <p className="text-lg text-gray-700 mb-6">
              Qualitative analysis is one of the most time-consuming parts of UX research. This is where Claude really shines.
            </p>
            <p className="text-lg text-gray-700 font-medium">
              You can use it to:
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <FileText className="w-5 h-5 text-orange-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Clean the Mess</h4>
              <p className="text-gray-700">
                Turn messy, &quot;um-heavy&quot; transcripts into clean, readable data.
              </p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
                <Brain className="w-5 h-5 text-amber-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Inductive Coding</h4>
              <p className="text-gray-700">
                Let it suggest initial codes based on raw data, then refine them yourself.
              </p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <AlertTriangle className="w-5 h-5 text-orange-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Find Contradictions</h4>
              <p className="text-gray-700">
                Ask Claude to find &quot;negative cases&quot; or data points that contradict your main themes. It&apos;s a great way 
                to check your own confirmation bias. (Because we all have that confirmation bias, Lol :D)
              </p>
            </div>
          </div>
          
          <div className="mt-8 bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl p-6 border border-orange-100">
            <p className="text-lg text-gray-700 text-center font-medium">
              Instead of replacing your thinking, it accelerates it — so you can focus more on interpretation and strategy.
            </p>
          </div>
        </div>
      </section>

      {/* Section 4: Turn Data into Artifacts */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center mb-8">
            <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mr-4">
              <Users className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <span className="text-sm font-medium text-amber-600">Tip 4</span>
              <h2 className="text-3xl font-bold text-gray-900">Turn Data into Real UX Artifacts</h2>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
            <p className="text-lg text-gray-700 mb-6">
              Once you have your insights, Claude can help you bring them to life. For example, you can ask it to:
            </p>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="flex items-start">
                <CheckCircle2 className="w-6 h-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">User Personas</h4>
                  <p className="text-gray-600">Build personas with goals, frustrations, and behaviors</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <CheckCircle2 className="w-6 h-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Customer Journeys</h4>
                  <p className="text-gray-600">Map out full customer journeys</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <CheckCircle2 className="w-6 h-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Key Moments</h4>
                  <p className="text-gray-600">Highlight moments where users struggle or drop off</p>
                </div>
              </div>
            </div>
            
            <div className="mt-6 bg-green-50 rounded-lg p-4">
              <p className="text-green-800">
                This makes it easier to communicate your findings and drive real design decisions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Don't Remove Yourself */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center mb-8">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mr-4">
              <Lightbulb className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <span className="text-sm font-medium text-red-600">Tip 5</span>
              <h2 className="text-3xl font-bold text-gray-900">Above All, Don&apos;t Remove Yourself from the Process</h2>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
              <div className="bg-red-50 rounded-lg p-6 mb-6 border border-red-100">
                <p className="text-lg text-red-800 font-medium">
                  Here&apos;s the reality: AI doesn&apos;t have empathy.
                </p>
              </div>
              <p className="text-gray-700 mb-4">
                Claude doesn&apos;t truly understand people. It doesn&apos;t feel frustration, confusion, or delight the way 
                users do. And sometimes, it will &quot;agree&quot; too easily instead of challenging assumptions.
              </p>
              <p className="text-gray-700 font-medium">
                That&apos;s why our role is still critical.
              </p>
            </div>
            
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
              <h4 className="font-semibold text-gray-900 mb-4">Always:</h4>
              <div className="space-y-4">
                <div className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-orange-500 mr-3 mt-0.5 flex-shrink-0" />
                  <p className="text-gray-700">Double-check outputs</p>
                </div>
                <div className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-orange-500 mr-3 mt-0.5 flex-shrink-0" />
                  <p className="text-gray-700">Look for bias</p>
                </div>
                <div className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-orange-500 mr-3 mt-0.5 flex-shrink-0" />
                  <p className="text-gray-700">Validate insights with real users</p>
                </div>
              </div>
              
              <div className="mt-6 bg-orange-50 rounded-lg p-4 border border-orange-100">
                <p className="text-orange-800 font-medium">
                  Think of AI-generated insights as starting points — not final answers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-br from-orange-100 via-orange-50 to-amber-50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-6 text-gray-900">Want to Discuss AI-Powered UX Research?</h2>
          <p className="text-xl text-gray-600 mb-8">
            I&apos;m always excited to chat about how AI tools like Claude can enhance (not replace) the human side of UX research.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="https://www.linkedin.com/in/chris-shan-d-rozario/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 bg-orange-500 text-white font-semibold rounded-lg hover:bg-orange-600 transition-colors"
            >
              Let&apos;s Connect
            </Link>
            <Link
              href="https://medium.com/@chrisshand27/supercharging-ux-research-with-claude-c46dd18e9b62"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 bg-white text-orange-600 font-semibold rounded-lg hover:bg-gray-50 transition-colors border border-orange-200"
            >
              Read on Medium
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-gray-400">Chris Shan D&apos; Rozario - UX Designer & Data Specialist</p>
        </div>
      </footer>
    </div>
  )
}
