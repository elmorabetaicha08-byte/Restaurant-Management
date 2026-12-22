function Dashboard() {
  const stats = [
    { title: "Total des clients", value: "248", icon: "👥", change: "+12%" },
    { title: "Commandes", value: "156", icon: "🛍️", change: "+8%" },
    { title: "Réservations", value: "42", icon: "📅", change: "+5%" },
    { title: "Revenus", value: "18 500 DH", icon: "💰", change: "+15%" }
  ];

  const reservations = [
    { name: "Sara El Amrani", date: "21 Décembre", time: "12:30", persons: 4, status: "Confirmée" },
    { name: "Youssef Benali", date: "21 Décembre", time: "13:00", persons: 2, status: "En attente" },
    { name: "Lina Haddad", date: "21 Décembre", time: "19:30", persons: 5, status: "Confirmée" },
    { name: "Adam Karim", date: "22 Décembre", time: "20:00", persons: 3, status: "Annulée" }
  ];

  const popularDishes = [
    { name: "Grilled Salmon", orders: 45, image: "/images/dishes/Grilled Salmon.jpeg" },
    { name: "Classic Burger", orders: 38, image: "/images/dishes/burger.jpeg" },
    { name: "Caesar Salad", orders: 29, image: "/images/dishes/Caesar Salad.jpeg" }
  ];

  return (
    <div className="admin-dashboard">
      <style>{`
        .admin-dashboard {
          padding: 30px;
          color: #0A0F14;
          font-family: Arial, sans-serif;
        }

        .dashboard-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 15px;
          margin-bottom: 30px;
        }

        .dashboard-header h1 {
          font-size: 28px;
          margin: 0 0 8px;
          color: #0F3D3E;
        }

        .dashboard-header p {
          color: #777;
          margin: 0;
        }

        .dashboard-date {
          background: #EADCC8;
          padding: 12px 18px;
          border-radius: 10px;
          font-size: 14px;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          margin-bottom: 30px;
        }

        .stat-card {
          background: white;
          padding: 22px;
          border-radius: 15px;
          border: 1px solid #eee;
          box-shadow: 0 4px 15px rgba(0,0,0,0.04);
        }

        .stat-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .stat-icon {
          background: #EADCC8;
          width: 45px;
          height: 45px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 22px;
        }

        .stat-change {
          color: #2E6F73;
          font-size: 13px;
          font-weight: bold;
        }

        .stat-card h2 {
          margin: 0 0 6px;
          font-size: 25px;
        }

        .stat-card p {
          color: #777;
          margin: 0;
          font-size: 14px;
        }

        .dashboard-content {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: 20px;
        }

        .dashboard-section {
          background: white;
          padding: 22px;
          border-radius: 15px;
          border: 1px solid #eee;
          box-shadow: 0 4px 15px rgba(0,0,0,0.04);
          min-width: 0;
        }

        .section-title {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .section-title h2 {
          font-size: 18px;
          margin: 0;
          color: #0F3D3E;
        }

        .section-title span {
          color: #C6601F;
          font-size: 13px;
          cursor: pointer;
        }

        .table-wrapper {
          overflow-x: auto;
        }

        .dashboard-table {
          width: 100%;
          border-collapse: collapse;
          min-width: 480px;
        }

        .dashboard-table th,
        .dashboard-table td {
          text-align: left;
          padding: 14px 10px;
          border-bottom: 1px solid #eee;
          font-size: 13px;
        }

        .dashboard-table th {
          color: #888;
          font-weight: 500;
        }

        .dashboard-table td {
          color: #333;
        }

        .status {
          padding: 6px 10px;
          border-radius: 20px;
          font-size: 11px;
          white-space: nowrap;
        }

        .confirmed {
          background: #e1f3e9;
          color: #247344;
        }

        .pending {
          background: #fff0d9;
          color: #a66a12;
        }

        .cancelled {
          background: #fbe3e3;
          color: #b33a3a;
        }

        .dish-item {
          display: flex;
          align-items: center;
          gap: 13px;
          margin-bottom: 18px;
        }

        .dish-item img {
          width: 55px;
          height: 55px;
          object-fit: cover;
          border-radius: 10px;
        }

        .dish-info {
          flex: 1;
        }

        .dish-info h4 {
          margin: 0 0 6px;
          font-size: 14px;
        }

        .dish-info p {
          margin: 0;
          color: #888;
          font-size: 12px;
        }

        .dish-orders {
          color: #0F3D3E;
          font-weight: bold;
          font-size: 13px;
        }

        @media (max-width: 1000px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .dashboard-content {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 550px) {
          .admin-dashboard {
            padding: 15px;
          }

          .stats-grid {
            grid-template-columns: 1fr;
          }

          .dashboard-header h1 {
            font-size: 23px;
          }
        }
      `}</style>

      <div className="dashboard-header">
        <div>
          <h1>Dashboard</h1>
          <p>Bienvenue dans votre espace d'administration TapResto.</p>
        </div>

        <div className="dashboard-date">
          📅 21 Décembre 2026
        </div>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div className="stat-card" key={index}>
            <div className="stat-top">
              <div className="stat-icon">{stat.icon}</div>
              <span className="stat-change">{stat.change}</span>
            </div>

            <h2>{stat.value}</h2>
            <p>{stat.title}</p>
          </div>
        ))}
      </div>

      <div className="dashboard-content">
        <div className="dashboard-section">
          <div className="section-title">
            <h2>Réservations récentes</h2>
            <span>Voir tout →</span>
          </div>

          <div className="table-wrapper">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Client</th>
                  <th>Date</th>
                  <th>Heure</th>
                  <th>Personnes</th>
                  <th>Statut</th>
                </tr>
              </thead>

              <tbody>
                {reservations.map((reservation, index) => (
                  <tr key={index}>
                    <td>{reservation.name}</td>
                    <td>{reservation.date}</td>
                    <td>{reservation.time}</td>
                    <td>{reservation.persons}</td>
                    <td>
                      <span className={`status ${
                        reservation.status === "Confirmée"
                          ? "confirmed"
                          : reservation.status === "En attente"
                          ? "pending"
                          : "cancelled"
                      }`}>
                        {reservation.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="dashboard-section">
          <div className="section-title">
            <h2>Plats populaires</h2>
            <span>Menu →</span>
          </div>

          {popularDishes.map((dish, index) => (
            <div className="dish-item" key={index}>
              <img src={dish.image} alt={dish.name} />

              <div className="dish-info">
                <h4>{dish.name}</h4>
                <p>Plats commandés</p>
              </div>

              <span className="dish-orders">{dish.orders}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
