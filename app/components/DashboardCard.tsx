interface DashboardCardProps {
    title: string;
    value: string;
    change: string;
  }
  
  export default function DashboardCard({
    title,
    value,
    change,
  }: DashboardCardProps) {
    return (
      <div className="bg-white border border-gray-200 rounded-3xl p-7 shadow-sm">
  
        <h3 className="text-gray-500 text-lg">
          {title}
        </h3>
  
        <div className="mt-5">
  
          <h2 className="text-5xl font-bold text-gray-800">
            {value}
          </h2>
  
          <p className="text-green-500 mt-4 text-lg">
            {change}
          </p>
  
        </div>
  
      </div>
    );
  }