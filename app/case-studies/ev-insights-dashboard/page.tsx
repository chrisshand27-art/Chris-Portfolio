import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowLeft, BarChart3, TrendingUp, Search, Eye, Database, Shield } from "lucide-react"

export default function EVInsightsDashboard() {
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
      <section className="bg-gradient-to-br from-blue-50 to-green-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">Electric Vehicle Insights Dashboard</h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Created with Tableau Desktop | Project by Beautiful Data Inc.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full">Tableau</span>
              <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full">Data Visualization</span>
              <span className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full">Dashboard Design</span>
              <span className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full">Sustainability</span>
            </div>
          </div>
        </div>
      </section>

      {/* Key Metrics */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">283,700</div>
              <div className="text-gray-600">Fuel Savings</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">50,600</div>
              <div className="text-gray-600">Maintenance Savings</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">282,320</div>
              <div className="text-gray-600">Insurance Cost</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">976,000</div>
              <div className="text-gray-600">Annual KM</div>
            </div>
          </div>

          {/* Dashboard Preview */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <Image
              src="/images/ev-dashboard-project.png"
              alt="Electric Vehicle Insights Dashboard - Complete View"
              width={1200}
              height={800}
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-center mb-8">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
              <Search className="w-6 h-6 text-blue-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Overview</h2>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-sm mb-8">
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              This interactive dashboard, built using Tableau Desktop, explores the adoption and impact of electric
              vehicles (EVs) across Australia. Designed to support data-driven decisions, it delivers actionable
              insights to policymakers, analysts, and business strategists.
            </p>

            <h3 className="text-2xl font-bold text-gray-900 mb-6">Project Goals</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <BarChart3 className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Distribution Analysis</h4>
                  <p className="text-gray-600 text-sm">
                    Understand EV distribution across states and territories in Australia
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Cost Savings</h4>
                  <p className="text-gray-600 text-sm">
                    Highlight cost savings in fuel and maintenance compared to traditional vehicles
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Search className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Interactive Exploration</h4>
                  <p className="text-gray-600 text-sm">
                    Enable exploration by trip type, region, and locality for deeper insights
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-orange-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Eye className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Visual Insights</h4>
                  <p className="text-gray-600 text-sm">
                    Deliver clear, visual insights with interactive components for decision-making
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Insights */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center mb-8">
            <div className="text-2xl mr-3">💡</div>
            <h2 className="text-3xl font-bold text-gray-900">Key Insights</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white border border-gray-200 rounded-xl p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">New South Wales leads in EV adoption</h3>
              <p className="text-gray-700 leading-relaxed">
                With the highest concentration of electric vehicles in Australia
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Battery Electric Vehicles (BEVs) are the most popular type
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Comprising over 60% of all electric vehicles in the dataset
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Significant fuel and maintenance savings reported
              </h3>
              <p className="text-gray-700 leading-relaxed">Especially in metro regions with higher annual kilometers</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Trip type and locality influence total kilometers
              </h3>
              <p className="text-gray-700 leading-relaxed">Affecting the overall cost effectiveness of EV ownership</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-8">
            <div className="flex items-center mb-6">
              <div className="text-2xl mr-3">⭐</div>
              <h3 className="text-2xl font-bold text-gray-900">Portfolio Value</h3>
            </div>
            <p className="text-lg text-gray-700 mb-6">This project exemplifies my ability to:</p>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                Turn complex data into accessible, visual insights
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                Design interactive dashboards for diverse user needs
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                Communicate data-driven stories that support sustainable decisions
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                Use Tableau Desktop to create business-ready analytics solutions
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Objectives & Data Handling */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Objectives</h2>
          <div className="bg-white rounded-xl p-8 shadow-sm mb-12">
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-start">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                Visualize EV distribution across Australian states
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                Compare adoption by EV type (BEV, FCEV, PHEV)
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                Identify cost savings in fuel and maintenance
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                Provide an interactive, filterable interface for deeper analysis
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                Support data-driven decision-making in transport policy and sustainability
              </li>
            </ul>
          </div>

          <div className="flex items-center mb-8">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
              <Database className="w-6 h-6 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Data Handling</h2>
          </div>

          <div className="space-y-8">
            <div className="bg-white rounded-xl p-8 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Source:</h3>
              <p className="text-gray-700">
                Dataset with EV registration records, household demographics, and usage metrics
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Preprocessing:</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Cleaned missing values and normalized text fields
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Aggregated data by state, EV type, and trip purpose
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Calculated derived fields like total savings and annual kilometers
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm">
              <div className="flex items-center mb-4">
                <Shield className="w-6 h-6 text-blue-600 mr-3" />
                <h3 className="text-xl font-semibold text-gray-900">Privacy & Ethics:</h3>
              </div>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  No personally identifiable information (PII) used
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Visuals adhere to ethical visualization principles: clarity, honesty, and inclusivity
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Implementation */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Technical Implementation</h2>
          <div className="bg-blue-50 rounded-xl p-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Tools & Technologies</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Tableau Desktop for visualization</li>
                  <li>• Interactive filtering and drill-down capabilities</li>
                  <li>• Geographic mapping with Australian states</li>
                  <li>• Custom calculated fields and parameters</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Key Features</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Real-time data filtering by trip type and locality</li>
                  <li>• Interactive charts and geographic visualizations</li>
                  <li>• Comprehensive KPI dashboard with key metrics</li>
                  <li>• Responsive design for various screen sizes</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Conclusion */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Impact & Results</h2>
          <div className="bg-white rounded-xl p-8 shadow-sm mb-8">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              This Electric Vehicle Insights Dashboard successfully transforms complex EV adoption data into actionable
              insights for stakeholders across Australia. The interactive design enables users to explore patterns,
              identify opportunities, and make informed decisions about sustainable transportation policies.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              The project demonstrates the power of effective data visualization in supporting the transition to
              sustainable transportation, providing clear evidence of the economic and environmental benefits of
              electric vehicle adoption.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 text-center shadow-sm">
              <div className="text-2xl font-bold text-blue-600 mb-2">100%</div>
              <div className="text-gray-600 text-sm">Interactive dashboard functionality</div>
            </div>
            <div className="bg-white rounded-xl p-6 text-center shadow-sm">
              <div className="text-2xl font-bold text-green-600 mb-2">8</div>
              <div className="text-gray-600 text-sm">Australian states & territories analyzed</div>
            </div>
            <div className="bg-white rounded-xl p-6 text-center shadow-sm">
              <div className="text-2xl font-bold text-purple-600 mb-2">3</div>
              <div className="text-gray-600 text-sm">EV types compared (BEV, FCEV, PHEV)</div>
            </div>
          </div>
        </div>
      </section>

      {/* Next Steps */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">What's Next?</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            This dashboard showcases my expertise in transforming complex datasets into compelling visual narratives
            that drive sustainable decision-making and business strategy.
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
