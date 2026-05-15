import Header from '../components/Header';
import colorBg from '../assets/colorbg.jpg';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F5F4F0] font-sans overflow-x-hidden">
      <Header />

      {/* ── HERO ── */}
      <section
        className="relative w-full min-h-screen flex items-center justify-center bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${colorBg})` }}
      >
        {/* Dark scrim */}
        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center gap-6">
          {/* Eyebrow */}
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-white/60 border border-white/20 rounded-full px-4 py-1.5 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            Singapore-Based · Performance-Driven
          </span>

          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-[1.05] tracking-tight">
            Truth,<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
              Delivered.
            </span>
          </h1>

          <p className="text-lg md:text-xl text-white/70 max-w-xl leading-relaxed">
            Performance-driven sales for essential service industries — built on trust, scaled through results.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-3 mt-2">
            <a
              href="#"
              className="px-7 py-3.5 rounded-full bg-blue-600 text-white font-semibold text-sm shadow-lg hover:bg-blue-700 active:scale-95 transition-all duration-150"
            >
              Partner With Us
            </a>
            <a
              href="#"
              className="px-7 py-3.5 rounded-full border border-white/30 text-white font-semibold text-sm backdrop-blur-sm hover:bg-white/10 transition-all duration-150"
            >
              Learn More
            </a>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/40 text-xs tracking-widest uppercase animate-bounce">
          <span>Scroll</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* ── STATS STRIP ── */}
      <section className="bg-blue-600 text-white py-10 px-6">
        <div className="max-w-screen-xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: '500+', label: 'Business Partners' },
            { value: '2024', label: 'Founded' },
            { value: '3+', label: 'Industries Served' },
            { value: '100%', label: 'Results-Based Model' },
          ].map(({ value, label }) => (
            <div key={label} className="flex flex-col gap-1">
              <span className="text-3xl md:text-4xl font-extrabold tracking-tight">{value}</span>
              <span className="text-sm text-blue-200 font-medium">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── WHAT WE DO ── */}
      <section className="py-24 px-6 bg-[#F5F4F0]">
        <div className="max-w-screen-xl mx-auto">
          <div className="mb-14">
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-blue-600">What We Do</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight max-w-xl">
              Sales That Pay<br />For Themselves.
            </h2>
            <p className="mt-4 text-gray-500 max-w-lg leading-relaxed">
              We partner with essential service providers — energy, utilities, telecom, and facilities management — generating scalable revenue through direct B2B and B2C sales. You pay only for results.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: '⚡',
                title: 'Energy & Utilities',
                desc: 'Direct sales campaigns that move customers and drive measurable growth for energy and utility providers.',
              },
              {
                icon: '📡',
                title: 'Telecommunications',
                desc: 'Targeted outreach programs that cut through noise and convert prospects into long-term subscribers.',
              },
              {
                icon: '🏢',
                title: 'Facilities Management',
                desc: 'B2B sales pipelines built for facilities and managed service providers seeking steady enterprise contracts.',
              },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-200 group">
                <div className="text-3xl mb-4">{icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY VERITAS ── */}
      <section className="py-24 px-6 bg-gray-900 text-white">
        <div className="max-w-screen-xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          {/* Text side */}
          <div>
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-blue-400">Why Veritas</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-extrabold leading-tight">
              Built on Trust.<br />Scaled Through Results.
            </h2>
            <p className="mt-5 text-gray-400 leading-relaxed">
              Founded on 1 April 2024, Veritas grew from the ground up — starting with zero capital and a founder's firsthand experience in door-to-door sales. We reinvested everything into our people, our training, and our partners.
            </p>
            <a href="#" className="mt-8 inline-flex items-center gap-2 text-blue-400 font-semibold text-sm hover:text-blue-300 transition-colors">
              Our Story
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>

          {/* Pillars side */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { title: 'Truth Above All', desc: 'Radical transparency with every client and partner.' },
              { title: 'Performance is the Standard', desc: 'Results are the only metric that matters.' },
              { title: 'People Over Transactions', desc: 'We build careers, not just close deals.' },
              { title: 'Growth is Non-Negotiable', desc: 'Continuous learning drives our team forward.' },
              { title: 'Ownership Mentality', desc: 'Every team member leads their role.' },
              { title: 'Built as a Team', desc: 'Collective success over individual wins.' },
            ].map(({ title, desc }) => (
              <div key={title} className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors duration-200">
                <h4 className="text-sm font-bold text-white mb-1">{title}</h4>
                <p className="text-xs text-gray-400 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-24 px-6 bg-[#F5F4F0]">
        <div className="max-w-screen-xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-blue-600">Our Process</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-extrabold text-gray-900">How It Works</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Partner', desc: 'We onboard your business and understand your ideal customer profile.' },
              { step: '02', title: 'Build', desc: 'Our sales teams are trained and deployed specifically for your campaign.' },
              { step: '03', title: 'Execute', desc: 'Direct B2B and B2C outreach begins, tracked in real time.' },
              { step: '04', title: 'Scale', desc: 'Results are optimised and campaigns scaled across industries.' },
            ].map(({ step, title, desc }) => (
              <div key={step} className="relative bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
                <span className="text-5xl font-black text-gray-100 leading-none">{step}</span>
                <h3 className="mt-3 text-lg font-bold text-gray-900">{title}</h3>
                <p className="mt-2 text-sm text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── IMAGE PLACEHOLDER SECTION ── */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-screen-xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Placeholder image block */}
          <div className="w-full h-80 rounded-2xl bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-300 text-sm font-medium">
            Image Placeholder
          </div>
          <div>
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-blue-600">Our Mission</span>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
              Developing Sales Professionals That Last.
            </h2>
            <p className="mt-4 text-gray-500 leading-relaxed">
              Our mission goes beyond closing deals. We develop high-performing sales professionals equipped for long-term success — building careers while delivering results for our partners.
            </p>
            <ul className="mt-6 flex flex-col gap-3">
              {['Integrity in every interaction', 'Compassion for clients and candidates', 'Accountability at every level'].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-gray-700">
                  <span className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="py-24 px-6 bg-blue-600">
        <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-6">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">
            Ready to Scale<br />Your Sales?
          </h2>
          <p className="text-blue-200 text-lg">
            Join over 500 businesses growing with Veritas. No risk — you only pay for results.
          </p>
          <a
            href="#"
            className="px-8 py-4 rounded-full bg-white text-blue-600 font-bold text-sm shadow-lg hover:bg-blue-50 active:scale-95 transition-all duration-150"
          >
            Get Started Today
          </a>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-6">
        <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center">
              <svg className="w-3.5 h-3.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                <path d="M2 17l10 5 10-5"/>
                <path d="M2 12l10 5 10-5"/>
              </svg>
            </div>
            <span className="text-white font-semibold text-sm">Veritas Organisation</span>
          </div>
          <p className="text-xs text-gray-600 text-center">
            © {new Date().getFullYear()} Veritas Organisation Pte. Ltd. · Singapore · All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs">
            {['Services', 'Careers', 'About Us', 'Contact'].map((link) => (
              <a key={link} href="#" className="hover:text-white transition-colors">{link}</a>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}