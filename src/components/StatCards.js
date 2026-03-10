function StatCards({ data }) {
  const totalEmployees = data.length;
  const activeCount = data.filter((d) => d.isActive).length;

  const avgSalary = Math.round(
    data.reduce((sum, d) => sum + d.salary, 0) / totalEmployees
  );

  const avgRating = (
    data.reduce((sum, d) => sum + d.performanceRating, 0) / totalEmployees
  ).toFixed(2);

  const totalProjects = data.reduce((sum, d) => sum + d.projectsCompleted, 0);

  const departments = new Set(data.map((d) => d.department)).size;

  const cards = [
    {
      label: "Total Employees",
      value: totalEmployees,
      accent: "#6366f1",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
      sub: `${activeCount} active, ${totalEmployees - activeCount} inactive`,
    },
    {
      label: "Average Salary",
      value: `$${avgSalary.toLocaleString()}`,
      accent: "#10b981",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="1" x2="12" y2="23" />
          <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
      ),
      sub: `${departments} departments`,
    },
    {
      label: "Avg Performance",
      value: `${avgRating} / 5`,
      accent: "#f59e0b",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ),
      sub: "across all employees",
    },
    {
      label: "Projects Completed",
      value: totalProjects,
      accent: "#ec4899",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
      ),
      sub: `avg ${(totalProjects / totalEmployees).toFixed(1)} per person`,
    },
  ];

  return (
    <div className="stat-cards">
      {cards.map((card) => (
        <div key={card.label} className="stat-card">
          <div className="stat-card-icon" style={{ color: card.accent }}>
            {card.icon}
          </div>
          <div className="stat-card-content">
            <span className="stat-card-label">{card.label}</span>
            <span className="stat-card-value" style={{ color: card.accent }}>
              {card.value}
            </span>
            <span className="stat-card-sub">{card.sub}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default StatCards;
