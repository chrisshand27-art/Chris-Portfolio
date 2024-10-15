import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Shield, TrendingUp, AlertTriangle, BarChart3, Eye, Target } from "lucide-react"

export default function SecureBankCybersecurityAnalysis() {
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
      <section className="bg-gradient-to-br from-blue-50 to-red-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">SecureBank Cybersecurity Analysis</h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Security Assessment & Analysis | Project for SecureBank
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full">Cybersecurity</span>
              <span className="bg-red-100 text-red-800 px-4 py-2 rounded-full">Risk Assessment</span>
              <span className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full">NIST Framework</span>
              <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full">Power BI</span>
            </div>
          </div>
        </div>
      </section>

      {/* Key Metrics */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">504</div>
              <div className="text-gray-600">Total Open Incidents</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">5.48M</div>
              <div className="text-gray-600">Total Financial Impact</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">0.48</div>
              <div className="text-gray-600">User Reported Incidents</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">349</div>
              <div className="text-gray-600">Number High Severity</div>
            </div>
          </div>

          {/* Dashboard Preview */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <Image
              src="/images/nist-dashboard-clean.png"
              alt="NIST Cybersecurity Framework Dashboard - Clean View"
              width={1200}
              height={800}
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* IT Incident Analysis Dashboard */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">IT Incident Analysis Dashboard</h2>
          <div className="bg-blue-50 border-l-4 border-blue-500 rounded-xl p-8 mb-8">
            <p className="text-lg text-blue-800 leading-relaxed">
              This dashboard was created entirely in Microsoft Power BI, leveraging DAX measures, custom visualizations,
              and advanced filtering capabilities to provide an interactive experience for security stakeholders.
            </p>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-center mb-8">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
              <Eye className="w-6 h-6 text-blue-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Overview</h2>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-sm mb-8">
            <p className="text-lg text-gray-700 leading-relaxed">
              This project involved conducting a comprehensive security assessment for SecureBank using the NIST
              Cybersecurity Framework 2.0. The assessment focused on identifying vulnerabilities, evaluating security
              controls, and developing actionable recommendations to enhance the organization's security posture. I
              designed and developed all dashboards using Microsoft Power BI to provide interactive and insightful
              visualizations of security data.
            </p>
          </div>
        </div>
      </section>

      {/* Project Outcomes */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Project Outcomes</h2>
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white border border-gray-200 rounded-xl p-8">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Eye className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Enhanced Security Visibility</h3>
              <p className="text-gray-700 leading-relaxed">
                Provided clear visualization of security incidents and their impact
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-8">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Actionable Recommendations</h3>
              <p className="text-gray-700 leading-relaxed">
                Delivered specific steps to improve security posture and reduce risk
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-8">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Financial Impact Assessment</h3>
              <p className="text-gray-700 leading-relaxed">
                Quantified the cost of security incidents to prioritize investments
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Portfolio Value</h3>
            <p className="text-lg text-gray-700 mb-6">This project demonstrates my ability to:</p>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                Apply the NIST Cybersecurity Framework to assess organizational security
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                Analyze complex security data and identify meaningful patterns
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                Design effective dashboards in Power BI with interactive filtering and drill-down capabilities
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                Develop actionable recommendations based on data analysis
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                Communicate technical security concepts to business stakeholders
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Key Insights & Analysis */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Key Insights & Analysis</h2>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white border border-gray-200 rounded-xl p-8">
              <div className="flex items-center mb-4">
                <BarChart3 className="w-6 h-6 text-blue-600 mr-3" />
                <h3 className="text-xl font-semibold text-gray-900">Incident Trend Over Time</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                This line chart tracks incident volume by severity (High, Medium, Low) over time. A spike in
                high-severity incidents in January 2025 highlights a critical event requiring further investigation.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-8">
              <div className="flex items-center mb-4">
                <TrendingUp className="w-6 h-6 text-green-600 mr-3" />
                <h3 className="text-xl font-semibold text-gray-900">Incident Breakdown by Type</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                The matrix shows Finance as most impacted by data breaches (41) and phishing (46), while IT faces more
                network attacks (47). Malware (218) and phishing (201) are the most frequent incident types overall.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-8">
              <div className="flex items-center mb-4">
                <Shield className="w-6 h-6 text-red-600 mr-3" />
                <h3 className="text-xl font-semibold text-gray-900">Financial Impact by Source and Type</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                External sources cause the highest financial losses, mainly through phishing ($0.80M) and network
                attacks ($0.49M). Internal sources also contribute, particularly data breaches ($0.43M).
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-8">
              <div className="flex items-center mb-4">
                <AlertTriangle className="w-6 h-6 text-purple-600 mr-3" />
                <h3 className="text-xl font-semibold text-gray-900">Incident Distribution by Detection Method</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                A balanced distribution of attacks across Email (34.6%), USB (33.8%), and Web (31.6%) indicates the need
                for comprehensive security measures across all vectors.
              </p>
            </div>
          </div>

          {/* Dashboard for Phishing Campaign Manager */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
            <Image
              src="/images/phishing-campaign-manager-dashboard.png"
              alt="Dashboard for Phishing Campaign Manager - Comprehensive Phishing Simulation Analytics"
              width={1200}
              height={800}
              className="w-full h-auto"
            />
            <div className="p-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-3">Dashboard for Phishing Campaign Manager</h4>
              <p className="text-sm text-gray-600">
                This dashboard provides a comprehensive view of phishing simulation performance, highlighting employee
                susceptibility and identifying vulnerable groups. It enables data-driven decisions to refine campaign
                strategies, monitor trends, and strengthen phishing awareness initiatives across SecureBank.
              </p>
            </div>
          </div>

          {/* Dashboard for HR Manager */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
            <Image
              src="/images/hr-manager-dashboard.png"
              alt="Dashboard for HR Manager - Cybersecurity Training Effectiveness Analytics"
              width={1200}
              height={800}
              className="w-full h-auto"
            />
            <div className="p-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-3">Dashboard for HR Manager</h4>
              <p className="text-sm text-gray-600">
                This dashboard provides the HR Manager with insights into cybersecurity training effectiveness,
                highlighting participation rates, performance, and behavioral changes regarding phishing threats. It
                helps identify training gaps, assess departmental performance, and optimize training strategies to build
                a more cyber-aware workforce.
              </p>
            </div>
          </div>

          {/* Recommendations Section */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-8 mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Recommendations</h3>

            <div className="space-y-8">
              {/* Recommendation 3.1 */}
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h4 className="text-lg font-semibold text-gray-900 mb-3">
                  3.1 Phishing Campaign Manager: Implement Adaptive and Targeted Phishing Simulation Strategies Combined
                  with Enhanced Reporting Incentives
                </h4>
                <p className="text-gray-700 mb-4">
                  SecureBank's phishing defence shows a click rate of 27% and a credential submission rate of 10%,
                  indicating persistent vulnerability. Reporting rates are lower than click rates, highlighting a need
                  for stronger reporting culture. Additionally, departmental analysis reveals higher susceptibility in
                  IT and Marketing.
                </p>

                <h5 className="font-semibold text-gray-900 mb-3">Actionable Steps:</h5>
                <ul className="space-y-2 text-gray-700 mb-4">
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <strong>Tiered Simulations:</strong> Deploy phishing simulations with varying difficulty to assess
                    employees with consistent high scores through advanced simulations.
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <strong>Targeted Campaigns for High-Risk Departments:</strong> Focus on IT and Marketing with
                    tailored phishing simulations, e.g., vendor-themed attacks for Marketing and spear-phishing for IT.
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <strong>Gamify Reporting:</strong> Implement a recognition system for prompt reporting of phishing
                    attempts, fostering a reporting culture.
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <strong>Analyze High-Click, Low-Report Campaigns:</strong> Identify traits of deceptive campaigns to
                    refine future simulations.
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <strong>Continuous Monitoring and Feedback:</strong> Establish monthly reviews to assess simulation
                    effectiveness and adjust strategies.
                  </li>
                </ul>

                <div className="bg-green-50 rounded-lg p-4">
                  <p className="text-green-800 font-medium">Expected Outcome:</p>
                  <p className="text-green-700">
                    Enhanced phishing defense through targeted training, increased reporting rates, and reduced click
                    and credential submission rates.
                  </p>
                </div>
              </div>

              {/* Recommendation 3.2 */}
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h4 className="text-lg font-semibold text-gray-900 mb-3">
                  3.2 HR Manager: Revamp the Cybersecurity Training Program with a Focus on Engagement, Personalized
                  Learning Paths, and Post-Training Reinforcement
                </h4>
                <p className="text-gray-700 mb-4">
                  With a training completion rate of 35% and 317 employees failing training assessments, SecureBank
                  faces a significant training gap. Additionally, many employees with passing scores still exhibit risky
                  behaviors in phishing simulations, indicating a disconnect between training and practical application.
                </p>

                <h5 className="font-semibold text-gray-900 mb-3">Actionable Steps:</h5>
                <ul className="space-y-2 text-gray-700 mb-4">
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <strong>Increase Engagement:</strong> Integrate interactive modules, real-life case studies, and
                    micro-learning to boost completion rates.
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <strong>Personalized Learning Paths:</strong> Tailor training content based on role, previous
                    phishing simulation performance, and assessment scores.
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <strong>Follow-Up for Failing Employees:</strong> Implement automated reminders and mandatory
                    re-training for those who fail, particularly in high-risk departments.
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <strong>Post-Training Reinforcement:</strong> Maintain security awareness through ongoing
                    communication, quizzes, and brief refresher sessions.
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <strong>Improve Assessment Methods:</strong> Develop assessments that test practical application of
                    knowledge rather than rote memorization.
                  </li>
                </ul>

                <div className="bg-green-50 rounded-lg p-4">
                  <p className="text-green-800 font-medium">Expected Outcome:</p>
                  <p className="text-green-700">
                    Increased training completion, reduced failure rates, and stronger practical application of
                    cybersecurity concepts.
                  </p>
                </div>
              </div>

              {/* Recommendation 3.3 */}
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h4 className="text-lg font-semibold text-gray-900 mb-3">
                  3.3 IT Security Manager: Strengthen Proactive Threat Detection and Response Capabilities by
                  Prioritizing High-Impact Incident Types and Enhancing Cross-Departmental Collaboration
                </h4>
                <p className="text-gray-700 mb-4">
                  With 504 open incidents and $5.48M in financial impact, SecureBank must prioritize response to
                  high-severity threats. Phishing and network attacks account for the majority of incidents, with
                  Finance and IT departments particularly affected.
                </p>

                <h5 className="font-semibold text-gray-900 mb-3">Actionable Steps:</h5>
                <ul className="space-y-2 text-gray-700 mb-4">
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <strong>Prioritize High-Financial-Impact Incidents:</strong> Allocate resources to mitigate phishing
                    and network attacks, focusing on high-severity cases.
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <strong>Enhance Detection Capabilities:</strong> Strengthen email filtering, endpoint security, and
                    network monitoring to detect phishing and USB-originated threats.
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <strong>Departmental Threat Profiles:</strong> Develop tailored security protocols for departments
                    like Finance and IT to address specific risks.
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <strong>Reduce Incident Response Time:</strong> Implement SLAs for incident response and track
                    resolution times for high-severity cases.
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <strong>Promote Collaboration:</strong> Foster regular security briefings with high-risk departments
                    to improve threat awareness and reporting.
                  </li>
                </ul>

                <div className="bg-green-50 rounded-lg p-4">
                  <p className="text-green-800 font-medium">Expected Outcome:</p>
                  <p className="text-green-700">
                    Fewer successful incidents, reduced financial impact, and improved incident response efficiency.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Conclusion */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Impact & Results</h2>
          <div className="bg-white rounded-xl p-8 shadow-sm mb-8">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              This comprehensive cybersecurity assessment successfully identified critical vulnerabilities and provided
              SecureBank with a clear roadmap for enhancing their security posture. The interactive Power BI dashboards
              enable ongoing monitoring and data-driven decision making for security investments.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              The project demonstrates the effective application of the NIST Cybersecurity Framework in a real-world
              banking environment, providing measurable insights into security incidents and their financial impact.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 text-center shadow-sm">
              <div className="text-2xl font-bold text-blue-600 mb-2">504</div>
              <div className="text-gray-600 text-sm">Security incidents analyzed</div>
            </div>
            <div className="bg-white rounded-xl p-6 text-center shadow-sm">
              <div className="text-2xl font-bold text-green-600 mb-2">$5.48M</div>
              <div className="text-gray-600 text-sm">Financial impact quantified</div>
            </div>
            <div className="bg-white rounded-xl p-6 text-center shadow-sm">
              <div className="text-2xl font-bold text-purple-600 mb-2">6</div>
              <div className="text-gray-600 text-sm">Departments assessed</div>
            </div>
          </div>
        </div>
      </section>

      {/* Next Steps */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">What's Next?</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            This project showcases my expertise in cybersecurity assessment, data analysis, and creating compelling
            visualizations that drive security decision-making in enterprise environments.
          </p>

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
