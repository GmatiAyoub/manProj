const stats = [
  {
    title: "Total Tasks",
    number: 128,
    color: "text-blue-600",
    bg: "bg-blue-100",
  },
  {
    title: "Completed",
    number: 86,
    color: "text-green-600",
    bg: "bg-green-100",
  },
    { title: "In Progress",
    number: 42,
    color: "text-yellow-600",
    bg: "bg-yellow-100",
  },
  { title: "High Priority",
    number: 15,
    color: "text-red-600",
    bg: "bg-red-100",
  },
];
export default  function Statistics() {
    return (
        <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, index) => (
                <div key={index} className={`p-4 rounded-lg ${stat.bg}`}>
                    <h3 className={`text-lg font-semibold ${stat.color}`}>{stat.title}</h3>
                    <p className="text-2xl font-bold">{stat.number}</p>
                </div>
            ))}
        </div>
    )}