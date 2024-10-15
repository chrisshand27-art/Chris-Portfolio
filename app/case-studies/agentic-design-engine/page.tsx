import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, Cpu, Code, Figma, Rocket, Zap, GitBranch, CheckCircle2 } from "lucide-react"

export default function AgenticDesignEngineCaseStudy() {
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
      <section className="bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 py-20 text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">The Agentic Design Engine</h1>
            <p className="text-xl text-indigo-200 mb-8 max-w-3xl mx-auto">
              Automating UX Audits and Full-Stack Deployment with Multi-Agent Systems
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <span className="bg-indigo-500/30 text-indigo-200 px-4 py-2 rounded-full border border-indigo-400/30">AI Agents</span>
              <span className="bg-purple-500/30 text-purple-200 px-4 py-2 rounded-full border border-purple-400/30">UX Research</span>
              <span className="bg-blue-500/30 text-blue-200 px-4 py-2 rounded-full border border-blue-400/30">Automation</span>
              <span className="bg-cyan-500/30 text-cyan-200 px-4 py-2 rounded-full border border-cyan-400/30">Next.js</span>
            </div>
          </div>
        </div>
      </section>

      {/* Executive Summary */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-8 border border-indigo-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Executive Summary</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              In this project, I engineered a proprietary Agentic Workflow to bridge the gap between deep UX research 
              and production-ready code. By orchestrating a stack of AI agents (Codex, Antigravity, and MCP Plugins), 
              I significantly reduced the time from competitor analysis to a live, deployed Next.js site while 
              maintaining a design-first approach via Figma integration.
            </p>
          </div>
        </div>
      </section>

      {/* The Workflow: From Insight to Production */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">The Workflow: From Insight to Production</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Phase 1 */}
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mr-4">
                  <Cpu className="w-6 h-6 text-indigo-600" />
                </div>
                <div>
                  <span className="text-sm font-medium text-indigo-600">Phase 1</span>
                  <h3 className="text-xl font-bold text-gray-900">Intelligence & Audit (The Research Agent)</h3>
                </div>
              </div>
              <p className="text-gray-700 mb-4">
                I initialized Codex with a custom library of UX frameworks, including:
              </p>
              <ul className="space-y-2 text-gray-700 mb-4">
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  Heuristic Evaluations (Nielsen Norman 10)
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  PET Evaluation (Persuasion, Emotion, and Trust)
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  Competitive Benchmarking
                </li>
              </ul>
              <div className="bg-indigo-50 rounded-lg p-4">
                <p className="text-sm text-indigo-800">
                  <strong>Action:</strong> Fed the agent the client URL and competitor list. It generated a deep-dive 
                  markdown report identifying friction points and conversion opportunities.
                </p>
              </div>
            </div>

            {/* Phase 2 */}
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-4">
                  <Code className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <span className="text-sm font-medium text-purple-600">Phase 2</span>
                  <h3 className="text-xl font-bold text-gray-900">The Logic-to-Code Leap (Antigravity)</h3>
                </div>
              </div>
              <p className="text-gray-700 mb-4">
                Instead of manual wireframing, I used the validated Markdown report as the source of truth for Antigravity.
              </p>
              <div className="space-y-4">
                <div className="bg-purple-50 rounded-lg p-4">
                  <p className="text-sm text-purple-800">
                    <strong>Action:</strong> Uploaded the resource constraints and requirements.
                  </p>
                </div>
                <div className="bg-green-50 rounded-lg p-4">
                  <p className="text-sm text-green-800">
                    <strong>Result:</strong> The agent generated a functional, responsive Next.js codebase based on 
                    the UX recommendations from Phase 1.
                  </p>
                </div>
              </div>
            </div>

            {/* Phase 3 */}
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mr-4">
                  <Figma className="w-6 h-6 text-pink-600" />
                </div>
                <div>
                  <span className="text-sm font-medium text-pink-600">Phase 3</span>
                  <h3 className="text-xl font-bold text-gray-900">The Design Loop (Figma MCP)</h3>
                </div>
              </div>
              <p className="text-gray-700 mb-4">
                To ensure stakeholder buy-in (essential for consultancies), the code needed to be "reviewable" by humans.
              </p>
              <div className="space-y-4">
                <div className="bg-pink-50 rounded-lg p-4">
                  <p className="text-sm text-pink-800">
                    <strong>Action:</strong> Used a Figma MCP (Model Context Protocol) plugin back in Codex to 
                    reverse-engineer the generated code into a Figma file.
                  </p>
                </div>
                <div className="bg-green-50 rounded-lg p-4">
                  <p className="text-sm text-green-800">
                    <strong>Result:</strong> High-fidelity designs that allowed the client to leave comments and 
                    iterate before the final push.
                  </p>
                </div>
              </div>
            </div>

            {/* Phase 4 */}
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-cyan-100 rounded-full flex items-center justify-center mr-4">
                  <Rocket className="w-6 h-6 text-cyan-600" />
                </div>
                <div>
                  <span className="text-sm font-medium text-cyan-600">Phase 4</span>
                  <h3 className="text-xl font-bold text-gray-900">Deployment & CI/CD</h3>
                </div>
              </div>
              <p className="text-gray-700 mb-4">
                The final step moved the project from local code to a live environment.
              </p>
              <div className="space-y-4">
                <div className="bg-cyan-50 rounded-lg p-4">
                  <p className="text-sm text-cyan-800">
                    <strong>Action:</strong> Pushed the Antigravity code to GitHub and deployed via Vercel.
                  </p>
                </div>
                <div className="bg-green-50 rounded-lg p-4">
                  <p className="text-sm text-green-800">
                    <strong>Result:</strong> A fully functional, UX-optimized website live in a fraction of the 
                    traditional development time.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Tech Stack */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">The Tech Stack</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-xl shadow-sm border border-gray-100">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 border-b">Category</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 border-b">Tools Used</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr>
                  <td className="px-6 py-4 text-gray-700 font-medium">Orchestration</td>
                  <td className="px-6 py-4 text-gray-600">Codex (Custom GPT/Agent)</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-gray-700 font-medium">Logic/Development</td>
                  <td className="px-6 py-4 text-gray-600">Antigravity (Next.js Code Generation)</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-gray-700 font-medium">Design Handoff</td>
                  <td className="px-6 py-4 text-gray-600">Figma MCP Plugin</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-gray-700 font-medium">Version Control</td>
                  <td className="px-6 py-4 text-gray-600">GitHub</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-gray-700 font-medium">Deployment</td>
                  <td className="px-6 py-4 text-gray-600">Vercel (CI/CD)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* The UX Layer */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">The UX Layer: Human-in-the-Loop</h2>
          
          <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 mb-8">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Automation can produce fast results, but it shouldn't bypass the human touch that defines great UX. 
              Here's how I ensured design integrity:
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                  <span className="text-indigo-600 font-bold text-sm">1</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Audit Validation</h4>
                  <p className="text-gray-700">
                    Every insight from the Codex audit was manually reviewed against established heuristics before 
                    being passed to the code agent.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                  <span className="text-purple-600 font-bold text-sm">2</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Stakeholder Review Gate</h4>
                  <p className="text-gray-700">
                    Integrating Figma allowed clients to interact with designs in a familiar format, providing 
                    comments and approvals directly.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                  <span className="text-pink-600 font-bold text-sm">3</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Iterative Refinement</h4>
                  <p className="text-gray-700">
                    Any feedback was fed back into the Antigravity agent as updated requirements, creating a 
                    tight feedback loop.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Results & Impact */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Results & Impact</h2>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-xl p-8 text-center">
              <Zap className="w-12 h-12 text-indigo-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Faster Delivery</h3>
              <p className="text-gray-700">
                Significantly reduced time from competitor analysis to live deployment
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-8 text-center">
              <GitBranch className="w-12 h-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Seamless Integration</h3>
              <p className="text-gray-700">
                Multi-agent orchestration with human validation at critical checkpoints
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-xl p-8 text-center">
              <CheckCircle2 className="w-12 h-12 text-pink-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Design-First Approach</h3>
              <p className="text-gray-700">
                Maintained UX integrity through Figma integration and stakeholder review gates
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What I Learned / Future Iterations */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">What I Learned / Future Iterations</h2>
          
          <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-start">
                <div className="w-2 h-2 bg-indigo-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <p>
                  <strong>Agent Chaining is Powerful:</strong> The key was treating each agent as a specialist with 
                  a clear input/output contract.
                </p>
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <p>
                  <strong>Human Review is Non-Negotiable:</strong> Automation speeds up processes but cannot replace 
                  strategic thinking and creative problem-solving.
                </p>
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-pink-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <p>
                  <strong>Next Step:</strong> Integrate user testing data directly into the feedback loop for 
                  continuous optimization post-launch.
                </p>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-6">Interested in Agentic UX Workflows?</h2>
          <p className="text-xl text-indigo-200 mb-8">
            I'm happy to discuss how I built this system and explore how it might apply to your projects.
          </p>
          <Link
            href="https://www.linkedin.com/in/chris-shan-d-rozario/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-4 bg-white text-indigo-900 font-semibold rounded-lg hover:bg-indigo-50 transition-colors"
          >
            Let's Connect
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-gray-400">Chris Shan D' Rozario - UX Designer & Data Specialist</p>
        </div>
      </footer>
    </div>
  )
}
