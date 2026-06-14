import { useState } from "react";
import { Link } from "react-router-dom";
import { registerVolunteer } from "../services/api";

/**
 * VolunteerRegister Page
 *
 * Registration form for volunteers.
 * Collects personal info, skills, and availability.
 * Displays a success message upon successful registration.
 */
const VolunteerRegister = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    skills: "",
    availability: "Flexible",
  });

  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const availabilityOptions = [
    "Full-time",
    "Part-time",
    "Weekends Only",
    "Flexible",
    "On-call",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      if (!formData.name || !formData.email || !formData.phone || !formData.skills) {
        throw new Error("Please fill out all required fields.");
      }

      await registerVolunteer(formData);
      setStatus("success");
    } catch (err) {
      console.error(err);
      setStatus("error");
      setErrorMessage(
        err.response?.data?.error || err.message || "Registration failed. Please try again."
      );
    }
  };

  if (status === "success") {
    return (
      <div className="min-h-screen pt-24 pb-20 bg-slate-50 flex items-center justify-center px-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center animate-fade-in border border-emerald-100">
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-emerald-600" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-3">Thank You!</h2>
          <p className="text-slate-600 mb-8 leading-relaxed">
            Your registration was successful. Our coordination team will review your skills and reach out to you shortly. Welcome to the community!
          </p>
          <Link
            to="/"
            className="block w-full py-3 px-4 bg-gradient-to-r from-teal-600 to-emerald-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
          >
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-20 bg-slate-50 relative overflow-hidden">
      {/* Background decor */}
      <div className="absolute top-20 left-0 w-64 h-64 bg-emerald-200/40 rounded-full blur-3xl -z-10" />

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="animate-slide-up">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-extrabold text-slate-800 mb-4">
              Become a Volunteer
            </h1>
            <p className="text-slate-500 max-w-lg mx-auto">
              Join our network of dedicated individuals supporting healthcare access.
              Whether you have medical training or administrative skills, we need your help.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
            <div className="p-8">
              {status === "error" && (
                <div className="bg-red-50 text-red-700 p-4 rounded-xl mb-6 flex items-start gap-3 border border-red-100">
                  <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <p className="text-sm font-medium">{errorMessage}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-1">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white transition-colors"
                    placeholder="Jane Doe"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-1">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white transition-colors"
                      placeholder="jane@example.com"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-slate-700 mb-1">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white transition-colors"
                      placeholder="+1 (555) 000-0000"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="skills" className="block text-sm font-semibold text-slate-700 mb-1">
                    Relevant Skills <span className="text-red-500">*</span>
                  </label>
                  <p className="text-xs text-slate-500 mb-2">
                    E.g., First Aid Certified, Medical Transcription, Counseling, Driving, Administration.
                  </p>
                  <textarea
                    id="skills"
                    name="skills"
                    value={formData.skills}
                    onChange={handleChange}
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white transition-colors"
                    placeholder="I am a certified nurse and can help with triage..."
                    required
                  />
                </div>

                <div>
                  <label htmlFor="availability" className="block text-sm font-semibold text-slate-700 mb-1">
                    Availability <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="availability"
                    name="availability"
                    value={formData.availability}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white transition-colors appearance-none"
                    required
                  >
                    {availabilityOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className={`w-full py-4 rounded-xl font-bold text-lg text-white transition-all ${
                      status === "loading"
                        ? "bg-slate-400 cursor-not-allowed"
                        : "bg-gradient-to-r from-emerald-500 to-teal-600 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                    }`}
                  >
                    {status === "loading" ? "Submitting..." : "Complete Registration"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VolunteerRegister;
