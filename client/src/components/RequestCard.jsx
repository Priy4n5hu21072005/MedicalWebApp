/**
 * RequestCard Component
 *
 * Displays a single patient support request in the Dashboard.
 * Shows ticket ID, patient name, priority badge, suggested category,
 * and time since submission. Used in the "Latest Requests" activity feed.
 */
const RequestCard = ({ request }) => {
  const priorityStyles = {
    High: "priority-high",
    Medium: "priority-medium",
    Low: "priority-low",
  };

  // Calculate relative time (e.g., "2 hours ago")
  const getRelativeTime = (dateString) => {
    const now = new Date();
    const then = new Date(dateString);
    const diffMs = now - then;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  };

  return (
    <div className="bg-white rounded-xl p-4 border border-slate-100 hover:border-teal-200 hover:shadow-md transition-all duration-200">
      <div className="flex items-start justify-between gap-3">
        {/* Left: Patient Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <p className="text-sm font-bold text-slate-800 truncate">
              {request.fullName}
            </p>
            <span
              className={`${priorityStyles[request.priority]} text-xs font-semibold px-2 py-0.5 rounded-full flex-shrink-0`}
            >
              {request.priority}
            </span>
          </div>
          <p className="text-xs text-teal-600 font-medium mb-1">
            {request.suggestedCategory}
          </p>
          <p className="text-xs text-slate-400 line-clamp-2">
            {request.aiSummary}
          </p>
        </div>

        {/* Right: Ticket ID & Time */}
        <div className="text-right flex-shrink-0">
          <p className="text-xs font-mono font-bold text-teal-600 mb-1">
            {request.ticketId}
          </p>
          <p className="text-xs text-slate-400">
            {getRelativeTime(request.createdAt)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default RequestCard;
