import { Link } from "react-router-dom";

/**
 * TicketSuccess Component
 *
 * Displays a full success screen after a patient submits a support request.
 * Shows the AI-generated ticket with:
 *   - Unique ticket ID
 *   - Priority level (color-coded badge)
 *   - AI-generated summary
 *   - Suggested category
 *   - Submission timestamp
 *
 * Also includes a medical disclaimer and navigation options.
 */
const TicketSuccess = ({ ticket, onReset }) => {
  // Map priority to badge styles
  const priorityStyles = {
    High: "priority-high",
    Medium: "priority-medium",
    Low: "priority-low",
  };

  // Format the submission timestamp
  const formattedDate = new Date(ticket.createdAt).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  return (
    <div className="animate-fade-in">
      {/* Success Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-emerald-100 rounded-full mb-4">
          <svg
            className="w-10 h-10 text-emerald-600"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-slate-800 mb-2">
          Support Request Submitted!
        </h2>
        <p className="text-slate-500">
          Your concern has been received and analyzed by our AI system.
        </p>
      </div>

      {/* Ticket Card */}
      <div className="bg-white rounded-2xl border border-teal-100 shadow-lg overflow-hidden max-w-lg mx-auto">
        {/* Ticket Header */}
        <div className="bg-gradient-to-r from-teal-600 to-emerald-600 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-teal-100 text-xs uppercase tracking-wider">Ticket ID</p>
              <p className="text-white text-xl font-mono font-bold">{ticket.ticketId}</p>
            </div>
            <span
              className={`${priorityStyles[ticket.priority]} text-sm font-bold px-4 py-1.5 rounded-full`}
            >
              {ticket.priority} Priority
            </span>
          </div>
        </div>

        {/* Ticket Details */}
        <div className="px-6 py-5 space-y-4">
          {/* Patient Info */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">Patient</p>
              <p className="text-sm font-semibold text-slate-700">{ticket.fullName}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">City</p>
              <p className="text-sm font-semibold text-slate-700">{ticket.city}</p>
            </div>
          </div>

          {/* AI Summary */}
          <div className="bg-teal-50/50 rounded-xl p-4 border border-teal-100">
            <div className="flex items-center gap-2 mb-2">
              <svg className="w-4 h-4 text-teal-600" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
              </svg>
              <p className="text-xs font-semibold text-teal-700 uppercase tracking-wider">
                AI Summary
              </p>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              {ticket.aiSummary}
            </p>
          </div>

          {/* Category and Timestamp */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">
                Suggested Category
              </p>
              <p className="text-sm font-semibold text-teal-600">
                {ticket.suggestedCategory}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">Submitted</p>
              <p className="text-sm text-slate-600">{formattedDate}</p>
            </div>
          </div>
        </div>

        {/* Medical Disclaimer */}
        <div className="px-6 py-3 bg-amber-50 border-t border-amber-100">
          <p className="text-xs text-amber-700 flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
            </svg>
            This is not a medical diagnosis. Please consult a healthcare professional.
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-center gap-4 mt-8">
        <button
          onClick={onReset}
          className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-600 to-emerald-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg shadow-teal-500/25 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Submit Another Request
        </button>
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 bg-white text-teal-700 border-2 border-teal-200 px-6 py-3 rounded-xl font-semibold hover:bg-teal-50 hover:-translate-y-0.5 transition-all duration-200"
        >
          View Dashboard
        </Link>
      </div>
    </div>
  );
};

export default TicketSuccess;
