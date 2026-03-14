export default function StressLessHomeSolutionsWebsite() {
  return (
    <div className="min-h-screen bg-[#F7F9F8] text-[#333333]">
      <header className="sticky top-0 z-20 border-b border-[#E8D8B5]/40 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F7F9F8] shadow-sm ring-1 ring-[#E8D8B5]">
              <svg viewBox="0 0 64 64" className="h-10 w-10" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 34C20 32 26 31 32 31C40 31 47 32 56 35" stroke="#7CB7A3" strokeWidth="4" strokeLinecap="round"/>
                <path d="M10 40C18 38 25 37 34 37C42 37 49 38 56 40" stroke="#E8D8B5" strokeWidth="4" strokeLinecap="round"/>
                <path d="M18 35V22L32 12L46 22V35" stroke="#0F5C5C" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M27 24H37V32H27V24Z" fill="#1F6FA8"/>
              </svg>
            </div>
            <div>
              <div className="text-2xl font-semibold tracking-tight">
                <span className="text-[#1D4F7A]">Stress</span>{" "}
                <span className="text-[#0F5C5C]">Less</span>
              </div>
              <div className="text-sm font-medium uppercase tracking-[0.2em] text-[#444C56]">
                Home Solutions
              </div>
            </div>
          </div>

          <nav className="hidden items-center gap-8 text-sm font-medium text-[#333333] md:flex">
            <a href="#situations" className="transition hover:text-[#0F5C5C]">Situations We Help With</a>
            <a href="#how-it-works" className="transition hover:text-[#0F5C5C]">How It Works</a>
            <a href="#about" className="transition hover:text-[#0F5C5C]">Why Us</a>
            <a href="#contact" className="transition hover:text-[#0F5C5C]">Contact</a>
          </nav>

          <a
            href="#offer-form"
            className="rounded-2xl bg-[#0F5C5C] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5"
          >
            Get My Offer
          </a>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div className="absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(to_right,#7CB7A3_0%,#E8D8B5_55%,#F7F9F8_100%)] opacity-25" />
          <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-8 lg:py-24">
            <div>
              <div className="mb-5 inline-flex items-center rounded-full border border-[#E8D8B5] bg-white px-4 py-2 text-sm text-[#0F5C5C] shadow-sm">
                Helping Homeowners Move Forward
              </div>
              <h1 className="max-w-3xl text-5xl font-semibold leading-tight tracking-tight text-[#1D3557] lg:text-6xl">
                Sell Your Home Without the Stress
              </h1>
              <p className="mt-6 max-w-2xl text-xl leading-8 text-[#355C5A]">
                Solutions for homeowners dealing with pre-foreclosure, tax delinquent property, inherited homes, divorce, vacant houses, and other difficult situations.
              </p>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-[#555]">
                Sell as-is. No repairs. No commissions. Close on your timeline.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  "Pre-Foreclosure",
                  "Tax Delinquent",
                  "Inherited Property",
                  "Vacant Homes",
                  "Divorce or Job Loss",
                  "Major Repairs",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[#7CB7A3]/30 bg-white px-4 py-2 text-sm font-medium text-[#355C5A] shadow-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#offer-form"
                  className="rounded-2xl bg-[#0F5C5C] px-6 py-4 text-base font-semibold text-white shadow-md transition hover:-translate-y-0.5"
                >
                  Get Your Fair Cash Offer
                </a>
                <a
                  href="tel:+12105551234"
                  className="rounded-2xl border border-[#1F6FA8]/20 bg-white px-6 py-4 text-base font-semibold text-[#1D4F7A] shadow-sm transition hover:-translate-y-0.5"
                >
                  Call or Text (210) 555-1234
                </a>
              </div>

              <div className="mt-10 grid max-w-2xl gap-4 sm:grid-cols-3">
                {[
                  ["No Fees", "No commissions or hidden costs"],
                  ["As-Is Sale", "No cleaning or repairs needed"],
                  ["Flexible Closing", "You choose the timeline"],
                ].map(([title, desc]) => (
                  <div key={title} className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-[#E8D8B5]/50">
                    <div className="text-sm font-semibold uppercase tracking-[0.15em] text-[#0F5C5C]">{title}</div>
                    <div className="mt-2 text-sm leading-6 text-[#666]">{desc}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -left-6 top-10 h-40 w-40 rounded-full bg-[#E8D8B5]/40 blur-3xl" />
              <div className="absolute -right-2 bottom-8 h-48 w-48 rounded-full bg-[#7CB7A3]/20 blur-3xl" />
              <div className="relative rounded-[2rem] bg-white p-5 shadow-xl ring-1 ring-[#E8D8B5]/50">
                <div className="rounded-[1.5rem] bg-gradient-to-br from-[#F7F9F8] to-[#EAF5F2] p-6">
                  <div className="mb-6 flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-semibold text-[#1D3557]">Get Your Fair Cash Offer</h2>
                      <p className="mt-1 text-sm text-[#666]">Tell us about the property below.</p>
                    </div>
                    <div className="rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-[#0F5C5C] shadow-sm">
                      No Obligation
                    </div>
                  </div>

                  <form id="offer-form" className="grid gap-4 sm:grid-cols-2">
                    <input className="rounded-2xl border border-[#DCE6E3] bg-white px-4 py-3 outline-none ring-0 transition focus:border-[#7CB7A3]" placeholder="First Name" />
                    <input className="rounded-2xl border border-[#DCE6E3] bg-white px-4 py-3 outline-none ring-0 transition focus:border-[#7CB7A3]" placeholder="Last Name" />
                    <input className="rounded-2xl border border-[#DCE6E3] bg-white px-4 py-3 outline-none ring-0 transition focus:border-[#7CB7A3]" placeholder="Phone Number" />
                    <input className="rounded-2xl border border-[#DCE6E3] bg-white px-4 py-3 outline-none ring-0 transition focus:border-[#7CB7A3]" placeholder="Email Address" />
                    <input className="sm:col-span-2 rounded-2xl border border-[#DCE6E3] bg-white px-4 py-3 outline-none ring-0 transition focus:border-[#7CB7A3]" placeholder="Property Address" />
                    <select className="rounded-2xl border border-[#DCE6E3] bg-white px-4 py-3 text-[#666] outline-none transition focus:border-[#7CB7A3]">
                      <option>Property Condition</option>
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Needs Repairs</option>
                      <option>Major Repairs Needed</option>
                    </select>
                    <select className="rounded-2xl border border-[#DCE6E3] bg-white px-4 py-3 text-[#666] outline-none transition focus:border-[#7CB7A3]">
                      <option>Timeline to Sell</option>
                      <option>ASAP</option>
                      <option>Within 30 Days</option>
                      <option>Within 60 Days</option>
                      <option>Just Exploring Options</option>
                    </select>
                    <textarea className="sm:col-span-2 min-h-[120px] rounded-2xl border border-[#DCE6E3] bg-white px-4 py-3 outline-none transition focus:border-[#7CB7A3]" placeholder="Tell us a little about the property or your situation" />
                    <button className="sm:col-span-2 rounded-2xl bg-[#1F6FA8] px-6 py-4 text-base font-semibold text-white shadow-md transition hover:-translate-y-0.5">
                      Get My Offer
                    </button>
                    <p className="sm:col-span-2 text-center text-sm text-[#666]">
                      No obligation. No fees. Your information is kept private.
                    </p>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="situations" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0F5C5C]">Situations We Help With</div>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-[#1D3557]">A Simple Solution When Life Gets Complicated</h2>
            <p className="mt-5 text-lg leading-8 text-[#666]">
              We work with homeowners facing difficult property situations and offer straightforward options that help you move forward.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {[
              ["Pre-Foreclosure", "Behind on payments and need to explore your options quickly and privately."],
              ["Tax Delinquent Property", "Owing back taxes and looking for a clean path forward."],
              ["Inherited Homes", "Inherited a house you do not want to keep, repair, or manage."],
              ["Vacant or Unwanted Houses", "Tired of holding a property that is draining time, money, or energy."],
              ["Major Repairs", "Need to sell as-is without spending money on contractors or updates."],
              ["Divorce or Life Changes", "Need a simple sale during a stressful personal transition."],
              ["Tired Landlords", "Done dealing with tenants, maintenance, and ongoing headaches."],
              ["Job Relocation", "Need flexibility and speed when life changes quickly."],
            ].map(([title, desc]) => (
              <div key={title} className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-[#E8D8B5]/50">
                <div className="mb-4 h-11 w-11 rounded-2xl bg-[#EAF5F2]" />
                <h3 className="text-xl font-semibold text-[#1D3557]">{title}</h3>
                <p className="mt-3 text-base leading-7 text-[#666]">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="how-it-works" className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div>
                <div className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0F5C5C]">How It Works</div>
                <h2 className="mt-4 text-4xl font-semibold tracking-tight text-[#1D3557]">Our Simple 3-Step Process</h2>
                <p className="mt-5 text-lg leading-8 text-[#666]">
                  We keep things clear, respectful, and straightforward from start to finish.
                </p>
              </div>
              <div className="grid gap-5">
                {[
                  ["1", "Tell Us About the Property", "Fill out the form or give us a call. We will ask a few simple questions about the property and your situation."],
                  ["2", "Receive a Fair Cash Offer", "After reviewing the details, we will present a no-obligation offer for you to consider."],
                  ["3", "Choose Your Closing Date", "If the offer works for you, we will close with a local title company on your timeline."],
                ].map(([num, title, desc]) => (
                  <div key={num} className="flex gap-5 rounded-[2rem] bg-[#F7F9F8] p-6 ring-1 ring-[#E8D8B5]/40">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#0F5C5C] text-lg font-bold text-white">{num}</div>
                    <div>
                      <h3 className="text-xl font-semibold text-[#1D3557]">{title}</h3>
                      <p className="mt-2 text-base leading-7 text-[#666]">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-[#E8D8B5]/50">
              <div className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0F5C5C]">Why Homeowners Choose Us</div>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight text-[#1D3557]">Professional, Flexible, and Straightforward</h2>
              <p className="mt-5 text-lg leading-8 text-[#666]">
                Our goal is simple: help homeowners solve property problems without adding more stress to their lives.
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {[
                "Local Texas Buyers",
                "No Realtor Commissions",
                "As-Is Purchases",
                "Flexible Closing Options",
                "Professional Title Company Closings",
                "No Pressure, No Obligation",
              ].map((item) => (
                <div key={item} className="rounded-[2rem] bg-[#EAF5F2] p-6 text-base font-semibold text-[#1D3557] ring-1 ring-[#7CB7A3]/20">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="mx-auto max-w-5xl px-6 text-center lg:px-8">
            <div className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0F5C5C]">Testimonials</div>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-[#1D3557]">What Homeowners Say</h2>
            <div className="mt-10 rounded-[2rem] bg-[#F7F9F8] p-8 shadow-sm ring-1 ring-[#E8D8B5]/50 lg:p-12">
              <p className="text-xl leading-9 text-[#355C5A]">
                “I was behind on payments and did not know what to do. Stress Less Home Solutions made the process simple, explained everything clearly, and helped me move forward without pressure.”
              </p>
              <div className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-[#0F5C5C]">Homeowner in San Antonio</div>
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="rounded-[2rem] bg-[#1D3557] px-8 py-12 text-center text-white shadow-xl lg:px-16 lg:py-16">
            <h2 className="text-4xl font-semibold tracking-tight">Ready to Sell Your Home Without the Stress?</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-white/80">
              Reach out today to discuss your situation and see what options may be available for your property.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a href="#offer-form" className="rounded-2xl bg-white px-6 py-4 text-base font-semibold text-[#1D3557] transition hover:-translate-y-0.5">
                Get Your Fair Cash Offer
              </a>
              <a href="tel:+12105551234" className="rounded-2xl border border-white/20 px-6 py-4 text-base font-semibold text-white transition hover:-translate-y-0.5">
                Call or Text (210) 555-1234
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E8D8B5]/40 bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 lg:grid-cols-3 lg:px-8">
          <div>
            <div className="text-xl font-semibold text-[#1D3557]">Stress Less Home Solutions</div>
            <p className="mt-3 max-w-sm text-sm leading-7 text-[#666]">
              Helping homeowners navigate difficult property situations with calm, clear solutions.
            </p>
          </div>
          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0F5C5C]">Service Areas</div>
            <p className="mt-3 text-sm leading-7 text-[#666]">
              All of Texas
            </p>
          </div>
          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0F5C5C]">Contact</div>
            <p className="mt-3 text-sm leading-7 text-[#666]">
              (210) 555-1234<br />
              info@stresslesshomesolutions.com
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
