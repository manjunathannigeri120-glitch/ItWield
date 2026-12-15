import { LogoIcon } from '@/components/ui/LogoIcon';
import { Link } from 'react-router-dom';
import { SectionLink } from '@/components/landing/SectionLink';

export function LandingFooter() {
  return (
      <footer className="pt-24 pb-12 px-6 bg-[#F4F7FF]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-16">
            
            <div className="col-span-2">
              <Link to="/" className="flex items-center space-x-2 mb-6">
                <LogoIcon className="w-8 h-8" />
                <span className="text-2xl font-black text-[#111827] tracking-tighter uppercase" style={{ fontFamily: "Montserrat, sans-serif" }}>ITWIELD</span>
              </Link>
              <p className="text-[#4B5563] text-sm max-w-sm">
                AI that operates your business automatically 24/7.
              </p>
            </div>

            <div>
              <h3 className="text-[#111827] font-bold mb-4">Product</h3>
              <ul className="space-y-3 text-sm text-[#4B5563]">
                <li><SectionLink id="executive-team" className="hover:text-[#0057FF] transition-colors">AI Executives</SectionLink></li>
                <li><SectionLink id="company-brain" className="hover:text-[#0057FF] transition-colors">Company Brain</SectionLink></li>
                <li><SectionLink id="business-outcome" className="hover:text-[#0057FF] transition-colors">Business Outcomes</SectionLink></li>
                <li><SectionLink id="executive-team" className="hover:text-[#0057FF] transition-colors">AI Workforce</SectionLink></li>
                <li><SectionLink id="control-center" className="hover:text-[#0057FF] transition-colors">Founder Control Center</SectionLink></li>
                <li><SectionLink id="connections" className="hover:text-[#0057FF] transition-colors">Connections</SectionLink></li>
                <li><Link to="/pricing" className="hover:text-[#0057FF] transition-colors">Pricing</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-[#111827] font-bold mb-4">SOLUTIONS</h4>
              <ul className="space-y-3 text-sm text-[#4B5563]">
                <li><SectionLink id="business-outcome" className="hover:text-[#0057FF] transition-colors">Customer Growth</SectionLink></li>
                <li><SectionLink id="how-it-works" className="hover:text-[#0057FF] transition-colors">Operations</SectionLink></li>
                <li><SectionLink id="connections" className="hover:text-[#0057FF] transition-colors">Technology</SectionLink></li>
                <li><SectionLink id="executive-team" className="hover:text-[#0057FF] transition-colors">Finance</SectionLink></li>
                <li><SectionLink id="control-center" className="hover:text-[#0057FF] transition-colors">Business Goals</SectionLink></li>
              </ul>
            </div>

            <div>
              <h4 className="text-[#111827] font-bold mb-4">RESOURCES</h4>
              <ul className="space-y-3 text-sm text-[#4B5563]">
                <li><SectionLink id="how-it-works" className="hover:text-[#0057FF] transition-colors">How It Works</SectionLink></li>
                <li><SectionLink id="trust" className="hover:text-[#0057FF] transition-colors">Trust & Security</SectionLink></li>
                <li><SectionLink id="faq" className="hover:text-[#0057FF] transition-colors">FAQ</SectionLink></li>
                <li><Link to="/pricing" className="hover:text-[#0057FF] transition-colors">Pricing</Link></li>
              </ul>
            </div>

          </div>
          
          <div className="border-t border-slate-100 pt-8 flex flex-col md:flex-row items-center justify-between text-[#4B5563] text-sm">
            <p>&copy; 2026 ItWield</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link to="/privacy" className="hover:text-[#111827] transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-[#111827] transition-colors">Terms &amp; Conditions</Link>
            </div>
          </div>
        </div>
      </footer>
  );
}
