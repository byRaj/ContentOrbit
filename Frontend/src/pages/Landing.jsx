import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 min-h-screen font-sans selection:bg-indigo-500 selection:text-white overflow-x-hidden transition-colors duration-300">
      
      <Navbar />

      {/* Grid Pattern Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-indigo-500 opacity-20 blur-[100px]"></div>
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        
        {/* HERO SECTION */}
        <section className="relative pt-32 pb-20 px-6 flex flex-col items-center text-center">
          <div className="max-w-4xl mx-auto space-y-8 animate-fade-in-up">
            <div className="inline-block px-4 py-1.5 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm mb-4 transition-colors">
              <span className="text-zinc-600 dark:text-zinc-300 font-medium text-sm flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                </span>
                Now with AI-Powered Insights
              </span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] text-zinc-900 dark:text-white">
              Schedule Smarter. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-indigo-400 dark:from-indigo-400 dark:to-indigo-300">
                Grow Faster.
              </span>
            </h1>

            <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
              The all-in-one social media management platform designed for modern creators. 
              Plan, analyze, and automate your content workflow effortlessly.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <button
                onClick={() => navigate("/login")}
                className="px-8 py-4 rounded-xl bg-indigo-600 text-white font-semibold transition-all hover:bg-indigo-500 hover:shadow-lg hover:shadow-indigo-500/20"
              >
                Get Started Free
              </button>
              <button className="px-8 py-4 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 font-medium hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors">
                View Demo
              </button>
            </div>
          </div>
          
          {/* Dashboard Preview Mockup */}
          <div className="mt-20 relative w-full max-w-5xl mx-auto">
            <div className="relative rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-md shadow-2xl p-2">
               <div className="w-full h-[400px] md:h-[600px] bg-zinc-100 dark:bg-zinc-950 rounded-xl flex items-center justify-center border border-zinc-200 dark:border-zinc-800/50">
                  <div className="text-center space-y-4">
                    <div className="w-16 h-16 bg-zinc-200 dark:bg-zinc-900 rounded-full mx-auto flex items-center justify-center">
                      <svg className="w-8 h-8 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <p className="text-zinc-400 dark:text-zinc-600 font-medium">[ Dashboard Preview Image Placeholder ]</p>
                  </div>
               </div>
            </div>
          </div>
        </section>


        {/* FEATURES SECTION */}
        <section className="py-24 px-6 relative">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-zinc-900 dark:text-white">Everything you need to scale</h2>
              <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
                Powerful tools to streamline your social media workflow, built for performance.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 text-left">
              {[
                {
                  title: "Multi-Platform Support",
                  desc: "Seamlessly publish to Instagram, Twitter, LinkedIn, and Facebook from a single dashboard.",
                  icon: (
                    <svg className="w-6 h-6 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                    </svg>
                  )
                },
                {
                  title: "AI Content Assistant",
                  desc: "Never run out of ideas. Let our AI generate captions, hashtags, and post ideas instantly.",
                  icon: (
                    <svg className="w-6 h-6 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  )
                },
                {
                  title: "Advanced Analytics",
                  desc: "Track engagement, follower growth, and best posting times with beautiful visual reports.",
                  icon: (
                    <svg className="w-6 h-6 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  )
                }
              ].map((feature, idx) => (
                <div key={idx} className="group p-8 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-indigo-500/50 transition-all duration-300">
                  <div className="w-12 h-12 rounded-lg bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-zinc-900 dark:text-white">{feature.title}</h3>
                  <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm">
                    {feature.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="py-24 px-6 border-y border-zinc-200 dark:border-zinc-900 bg-zinc-50 dark:bg-zinc-900/50">
          <div className="max-w-6xl mx-auto">
             <div className="flex flex-col md:flex-row items-center gap-16">
               <div className="flex-1 space-y-8">
                 <h2 className="text-3xl md:text-5xl font-bold leading-tight text-zinc-900 dark:text-white">
                   Workflow optimized for <span className="text-indigo-600 dark:text-indigo-400">speed</span>
                 </h2>
                 <p className="text-zinc-600 dark:text-zinc-400 text-lg">
                   Stop juggling multiple tabs and tools. Get 10x more done with our streamlined scheduling process.
                 </p>
                 
                 <div className="space-y-6">
                   {[
                     { step: "01", title: "Connect Accounts", text: "Link all your social profiles securely in one click." },
                     { step: "02", title: "Create & Schedule", text: "Drag and drop content into our visual calendar." },
                     { step: "03", title: "Analyze & Improve", text: "Get actionable insights to refine your strategy." }
                   ].map((item, i) => (
                     <div key={i} className="flex gap-4">
                       <span className="text-indigo-600 dark:text-indigo-500 font-mono font-bold pt-1">{item.step}</span>
                       <div>
                         <h4 className="text-zinc-900 dark:text-white font-semibold">{item.title}</h4>
                         <p className="text-zinc-500 text-sm">{item.text}</p>
                       </div>
                     </div>
                   ))}
                 </div>
               </div>
               
               <div className="flex-1 w-full relative">
                  <div className="relative bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 h-[400px] flex items-center justify-center shadow-lg dark:shadow-none">
                    <span className="text-zinc-400 dark:text-zinc-600 font-mono">[ Workflow Graphic Placeholder ]</span>
                  </div>
               </div>
             </div>
          </div>
        </section>

        {/* PRICING SECTION */}
        <section className="py-24 px-6 relative">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-zinc-900 dark:text-white">Simple, Transparent Pricing</h2>
              <p className="text-zinc-600 dark:text-zinc-400">Start for free, upgrade when you need to.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto items-stretch">
              <div className="flex flex-col p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 transition-all hover:border-zinc-300 dark:hover:border-zinc-700">
                <h3 className="text-xl font-semibold text-zinc-700 dark:text-zinc-300 mb-2">Starter</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-bold text-zinc-900 dark:text-white">$0</span>
                  <span className="text-zinc-500">/mo</span>
                </div>
                <ul className="space-y-4 mb-8 text-zinc-600 dark:text-zinc-400 text-sm flex-1">
                  {["5 posts per month", "1 Social Account", "Basic Scheduling", "7-day History"].map((item, i) => (
                    <li key={i} className="flex items-center gap-2">
                       <svg className="w-5 h-5 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => navigate("/login")}
                  className="w-full py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-white font-medium hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors mt-auto"
                >
                  Start Free
                </button>
              </div>

              <div className="relative flex flex-col p-8 rounded-3xl border border-indigo-200 dark:border-indigo-500/30 bg-indigo-50/50 dark:bg-indigo-500/5 transition-all">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-1 bg-indigo-600 text-white text-xs font-bold rounded-full shadow-lg border border-white dark:border-zinc-900">
                  MOST POPULAR
                </div>
                <h3 className="text-xl font-semibold text-zinc-900 dark:text-white mb-2">Pro Creator</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-bold text-zinc-900 dark:text-white">$29</span>
                  <span className="text-zinc-500">/mo</span>
                </div>
                <ul className="space-y-4 mb-8 text-zinc-700 dark:text-zinc-300 text-sm flex-1">
                  {["Unlimited posts", "5 Social Accounts", "AI Content Assistant", "Advanced Analytics", "Priority Support"].map((item, i) => (
                    <li key={i} className="flex items-center gap-2">
                       <svg className="w-5 h-5 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
                <button
                  className="w-full py-3 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-500/20 mt-auto"
                >
                  Get Started
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="py-32 px-6 text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold leading-tight text-zinc-900 dark:text-white">
              Ready to automate your growth?
            </h2>
            <p className="text-xl text-zinc-600 dark:text-zinc-400">
              Join thousands of creators who save 20+ hours a month.
            </p>
            <button
              onClick={() => navigate("/login")}
              className="px-10 py-4 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-bold hover:bg-zinc-800 dark:hover:bg-zinc-100 transition-colors"
            >
              Start for Free
            </button>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="bg-white dark:bg-zinc-950 pt-20 pb-10 border-t border-zinc-200 dark:border-zinc-900 transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 text-left">
              <div className="col-span-2 md:col-span-1">
                <div className="text-xl font-bold text-zinc-900 dark:text-white mb-4 tracking-tight">
                  SocialScheduler
                </div>
                <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-6 leading-relaxed max-w-xs">
                  The robust social media automation platform for creators, brands, and agencies.
                </p>
                
                <div className="mb-8">
                  <h5 className="font-semibold text-zinc-900 dark:text-white mb-3 text-sm">Stay up to date</h5>
                  <div className="flex gap-2 max-w-xs">
                    <input 
                      type="email" 
                      placeholder="Enter your email" 
                      className="bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-900 dark:text-white w-full focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                    />
                    <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                      Subscribe
                    </button>
                  </div>
                </div>

                <div className="flex gap-4">
                  <a href="#" className="text-zinc-400 hover:text-indigo-500 transition-colors" aria-label="Twitter">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
                  </a>
                  <a href="#" className="text-zinc-400 hover:text-indigo-500 transition-colors" aria-label="GitHub">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                  </a>
                  <a href="#" className="text-zinc-400 hover:text-indigo-500 transition-colors" aria-label="LinkedIn">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                  </a>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-zinc-900 dark:text-white mb-6">Product</h4>
                <ul className="space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
                  <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Features</a></li>
                  <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Pricing</a></li>
                  <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">API</a></li>
                  <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Integrations</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-zinc-900 dark:text-white mb-6">Resources</h4>
                <ul className="space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
                  <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Documentation</a></li>
                  <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Guides</a></li>
                  <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Community</a></li>
                  <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Help Center</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-zinc-900 dark:text-white mb-6">Company</h4>
                <ul className="space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
                  <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">About</a></li>
                  <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Blog</a></li>
                  <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Careers</a></li>
                  <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Legal</a></li>
                </ul>
              </div>
            </div>

            <div className="pt-8 border-t border-zinc-200 dark:border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-zinc-500">
              <p>© {new Date().getFullYear()} SocialScheduler. All rights reserved.</p>
              <div className="flex gap-6">
                <a href="#" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Cookies</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default Landing;
