/**
 * StatCard Component
 *
 * Displays a single statistic with label and icon.
 * Used on the Dashboard and Home pages for quick data summaries.
 * Includes a gradient accent stripe on the left border.
 */
const StatCard = ({ label, value, icon, color = "teal" }) => {
  const colorMap = {
    teal: {
      bg: "bg-teal-50",
      iconBg: "bg-gradient-to-br from-teal-500 to-teal-600",
      border: "border-l-teal-500",
      text: "text-teal-700",
    },
    emerald: {
      bg: "bg-emerald-50",
      iconBg: "bg-gradient-to-br from-emerald-500 to-emerald-600",
      border: "border-l-emerald-500",
      text: "text-emerald-700",
    },
    amber: {
      bg: "bg-amber-50",
      iconBg: "bg-gradient-to-br from-amber-500 to-orange-500",
      border: "border-l-amber-500",
      text: "text-amber-700",
    },
    red: {
      bg: "bg-red-50",
      iconBg: "bg-gradient-to-br from-red-500 to-rose-500",
      border: "border-l-red-500",
      text: "text-red-700",
    },
  };

  const styles = colorMap[color] || colorMap.teal;

  return (
    <div
      className={`${styles.bg} rounded-2xl p-6 border-l-4 ${styles.border} shadow-sm hover:shadow-md transition-shadow duration-200`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500 mb-1">{label}</p>
          <p className={`text-3xl font-extrabold ${styles.text}`}>{value}</p>
        </div>
        <div
          className={`w-12 h-12 ${styles.iconBg} rounded-xl flex items-center justify-center shadow-md`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
};

export default StatCard;
