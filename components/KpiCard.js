// components/KpiCard.js
export default function KpiCard({ title, value, children }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md flex items-center justify-between">
      <div>
        <h3 className="text-sm font-medium text-gray-500">{title}</h3>
        <p className="mt-1 text-3xl font-semibold text-gray-900">{value}</p>
      </div>
      {children ? <div className="ml-4">{children}</div> : null}
    </div>
  );
}
