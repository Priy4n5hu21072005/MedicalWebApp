import { Link } from "react-router-dom";
import HeroSection from "../components/HeroSection";
import FeatureCard from "../components/FeatureCard";

/**
 * Home Page
 *
 * The landing page for CareConnect AI. Contains:
 * - Hero section with headline and CTAs
 * - Features overview section (3 cards)
 * - How it works section
 * - "How this helps NGOs" section
 */
const Home = () => {
  // Feature cards data
  const features = [
    {
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
        </svg>
      ),
      title: "Patient Support",
      description:
        "Submit health concerns and receive AI-powered triage with automatic priority classification, summaries, and ticket tracking.",
      gradient: "bg-gradient-to-br from-teal-500 to-teal-600",
    },
    {
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
        </svg>
      ),
      title: "Volunteer Network",
      description:
        "Join our volunteer network to support communities in need. Register with your skills and availability to make a difference.",
      gradient: "bg-gradient-to-br from-emerald-500 to-emerald-600",
    },
    {
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
        </svg>
      ),
      title: "NGO Dashboard",
      description:
        "Real-time overview of support requests, volunteer count, and priority cases. Everything coordinators need at a glance.",
      gradient: "bg-gradient-to-br from-cyan-500 to-cyan-600",
    },
  ];

  // "How it works" steps
  const steps = [
    {
      step: "01",
      title: "Submit Concern",
      description: "Patients describe their health concern through a simple, accessible form.",
    },
    {
      step: "02",
      title: "AI Analysis",
      description: "Our AI engine analyzes the message, assigns priority, and generates a summary.",
    },
    {
      step: "03",
      title: "Get Ticket",
      description: "A unique support ticket is created with all AI insights for tracking.",
    },
    {
      step: "04",
      title: "NGO Acts",
      description: "Coordinators view the dashboard, prioritize cases, and assign volunteers.",
    },
  ];

  // NGO benefit items
  const ngoBenefits = [
    {
      icon: "⚡",
      title: "Faster Patient Intake",
      description: "Digitize the intake process. What took 10–15 minutes per patient now takes under 2 minutes.",
    },
    {
      icon: "🤝",
      title: "Better Volunteer Coordination",
      description: "View the full volunteer pool with skills and availability. No more spreadsheet juggling.",
    },
    {
      icon: "🎯",
      title: "Quick Request Prioritization",
      description: "AI automatically classifies urgency. Critical cases surface first on the dashboard.",
    },
    {
      icon: "📉",
      title: "Reduced Manual Effort",
      description: "Automated ticket generation, categorization, and summaries save hours of triage work.",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <HeroSection />

      {/* Features Section */}
      <section className="py-20 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-in">
            <p className="text-teal-600 font-semibold text-sm uppercase tracking-wider mb-2">
              Core Features
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800">
              Everything Your NGO Needs
            </h2>
            <p className="mt-3 text-slate-500 max-w-xl mx-auto">
              A complete digital platform for patient support, volunteer
              management, and operational visibility.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <FeatureCard {...feature} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-teal-600 font-semibold text-sm uppercase tracking-wider mb-2">
              How It Works
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800">
              From Concern to Care in 4 Steps
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((item, index) => (
              <div key={item.step} className="text-center group">
                <div className="w-16 h-16 mx-auto bg-gradient-to-br from-teal-500 to-emerald-500 rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-teal-500/20 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-white font-extrabold text-lg">{item.step}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{item.description}</p>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 right-0 w-8 text-teal-300">
                    →
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How This Helps NGOs */}
      <section className="py-20 bg-gradient-to-br from-teal-600 to-emerald-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-teal-200 font-semibold text-sm uppercase tracking-wider mb-2">
              Real Impact
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              How This Helps NGOs
            </h2>
            <p className="mt-3 text-teal-100 max-w-xl mx-auto">
              CareConnect AI transforms how healthcare NGOs operate — from
              intake to action.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {ngoBenefits.map((benefit) => (
              <div
                key={benefit.title}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-colors duration-200"
              >
                <div className="text-3xl mb-3">{benefit.icon}</div>
                <h3 className="text-lg font-bold text-white mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm text-teal-100 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white hero-pattern">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold text-slate-800 mb-4">
            Ready to Make a Difference?
          </h2>
          <p className="text-slate-500 mb-8 max-w-lg mx-auto">
            Whether you need healthcare support or want to volunteer your time
            and skills, CareConnect AI connects you with the care community.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/patient-support"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-600 to-emerald-600 text-white px-8 py-3.5 rounded-xl font-semibold shadow-lg shadow-teal-500/25 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
            >
              Get Support Now
            </Link>
            <Link
              to="/volunteer"
              className="inline-flex items-center gap-2 bg-white text-teal-700 border-2 border-teal-200 px-8 py-3.5 rounded-xl font-semibold hover:bg-teal-50 hover:border-teal-300 hover:-translate-y-0.5 transition-all duration-200"
            >
              Become a Volunteer
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
