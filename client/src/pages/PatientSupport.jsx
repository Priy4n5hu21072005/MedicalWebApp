import { useState } from "react";
import { submitPatientRequest } from "../services/api";
import TicketSuccess from "../components/TicketSuccess";

/**
 * PatientSupport Page
 *
 * Form for patients to submit health concerns. Handles:
 * - Form state and validation
 * - Submission to backend via API service
 * - Loading and error states
 * - Rendering the TicketSuccess component on success
 */
const PatientSupport = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    age: "",
    city: "",
    healthConcern: "General Consultation",
    message: "",
  });

  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errorMessage, setErrorMessage] = useState("");
  const [ticketData, setTicketData] = useState(null);

  const categories = [
    "General Consultation",
    "Mental Health Support",
    "Elderly Care",
    "Child Health",
    "Emergency Assistance",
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
      // Basic client-side validation
      if (!formData.fullName || !formData.email || !formData.age || !formData.city || !formData.message) {
        throw new Error("Please fill out all required fields.");
      }

      const response = await submitPatientRequest(formData);
      setTicketData(response.ticket);
      setStatus("success");
    } catch (err) {
      console.error(err);
      setStatus("error");
      setErrorMessage(
        err.response?.data?.error || err.message || "Something went wrong. Please try again."
      );
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: "",
      email: "",
      age: "",
      city: "",
      healthConcern: "General Consultation",
      message: "",
    });
    setStatus("idle");
    setTicketData(null);
  };

  return (
    <div className="min-h-screen pt-24 pb-20 bg-slate-50 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-1/2 h-96 bg-teal-100/50 rounded-bl-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-1/2 h-96 bg-emerald-100/50 rounded-tr-full blur-3xl -z-10" />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {status === "success" && ticketData ? (
          <TicketSuccess ticket={ticketData} onReset={handleReset} />
        ) : (
          <div className="animate-slide-up">
            <div className="text-center mb-10">
              <h1 className="text-3xl font-extrabold text-slate-800 mb-4">
                Get Medical Support
              </h1>
              <p className="text-slate-500">
                Please provide details about your health concern. Our AI will automatically
                triage your request to ensure you get help quickly.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
              <div className="bg-gradient-to-r from-teal-600 to-emerald-600 px-8 py-6">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <svg className="w-6 h-6 text-teal-100" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                  </svg>
                  Patient Intake Form
                </h2>
              </div>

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
                  {/* Personal Info Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="fullName" className="block text-sm font-semibold text-slate-700 mb-1">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white transition-colors"
                        placeholder="John Doe"
                        required
                      />
                    </div>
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
                        placeholder="john@example.com"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="age" className="block text-sm font-semibold text-slate-700 mb-1">
                        Age <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="number"
                        id="age"
                        name="age"
                        value={formData.age}
                        onChange={handleChange}
                        min="0"
                        max="150"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white transition-colors"
                        placeholder="35"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="city" className="block text-sm font-semibold text-slate-700 mb-1">
                        City <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="city"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white transition-colors"
                        placeholder="New York"
                        required
                      />
                    </div>
                  </div>

                  {/* Health Concern Dropdown */}
                  <div>
                    <label htmlFor="healthConcern" className="block text-sm font-semibold text-slate-700 mb-1">
                      Concern Category <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="healthConcern"
                      name="healthConcern"
                      value={formData.healthConcern}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white transition-colors appearance-none"
                      required
                    >
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Detailed Message */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-slate-700 mb-1">
                      Detailed Message <span className="text-red-500">*</span>
                    </label>
                    <p className="text-xs text-slate-500 mb-2">
                      Please describe your symptoms, how long you've had them, and any other relevant details.
                    </p>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white transition-colors resize-y"
                      placeholder="I have had fever, weakness and headache for the last three days..."
                      required
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className={`w-full flex justify-center items-center gap-2 py-4 rounded-xl font-bold text-lg text-white transition-all ${
                        status === "loading"
                          ? "bg-slate-400 cursor-not-allowed"
                          : "bg-gradient-to-r from-teal-600 to-emerald-600 shadow-lg shadow-teal-500/30 hover:shadow-xl hover:shadow-teal-500/40 hover:-translate-y-0.5"
                      }`}
                    >
                      {status === "loading" ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Analyzing...
                        </>
                      ) : (
                        "Submit Request"
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientSupport;
