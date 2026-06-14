/**
 * FeatureCard Component
 *
 * A visually rich card used on the Home page to showcase key features.
 * Accepts an icon, title, description, and accent color.
 * Includes hover lift animation and gradient icon background.
 */
const FeatureCard = ({ icon, title, description, gradient }) => {
  return (
    <div className="group bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-xl hover:shadow-teal-500/5 hover:-translate-y-1 transition-all duration-300">
      {/* Icon container with gradient background */}
      <div
        className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 ${gradient} shadow-lg group-hover:scale-110 transition-transform duration-300`}
      >
        {icon}
      </div>

      <h3 className="text-lg font-bold text-slate-800 mb-2">{title}</h3>
      <p className="text-sm text-slate-500 leading-relaxed">{description}</p>
    </div>
  );
};

export default FeatureCard;
