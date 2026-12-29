
import React, { useState } from "react";
import "./AdminDashboard.css";

function AdminDashboard() {
  const stats = [
    {
      title: "Total Users",
      number: "1,250",
      icon: "👥",
      color: "blue",
    },
    {
      title: "Registered Hospitals",
      number: "48",
      icon: "🏥",
      color: "green",
    },
    {
      title: "Blood Donors",
      number: "860",
      icon: "❤️",
      color: "red",
    },
    {
      title: "Pending Approvals",
      number: "12",
      icon: "⏳",
      color: "orange",
    },
  ];

    const [hospitals, setHospitals] = useState([
  {
    name: "National Hospital Colombo",
    email: "national@gmail.com",
    date: "2026-12-20",
    status: "Pending",
  },
  {
    name: "Teaching Hospital Kandy",
    email: "kandy@gmail.com",
    date: "2026-12-21",
    status: "Pending",
  },
  {
    name: "General Hospital Galle",
    email: "galle@gmail.com",
    date: "2026-12-22",
    status: "Approved",
  },
]);

const [selectedHospital, setSelectedHospital] = useState(null);
const [showAllHospitals, setShowAllHospitals] = useState(false);
const [selectedUser, setSelectedUser] = useState(null);

const [users, setUsers] = useState([
  {
    name: "Nimal Perera",
    email: "nimal@gmail.com",
    date: "2026-12-24",
    status: "Pending",
  },
  {
    name: "Kasun Silva",
    email: "kasun@gmail.com",
    date: "2026-12-25",
    status: "Pending",
  },
]);
const [activities, setActivities] = useState([
  {
    title: "New Hospital Registration",
    description: "A new hospital has requested registration.",
    time: "Today",
  },
  {
    title: "New User Registered",
    description: "A new user joined HemoLink.",
    time: "Yesterday",
  },
  {
    title: "Blood Donation Request",
    description: "A new blood donation request was submitted.",
    time: "2 days ago",
  },
]);
const [showAllUsers, setShowAllUsers] = useState(false);

const displayedUsers = showAllUsers
  ? users
  : users.slice(0, 2);

const updateUserStatus = (email, newStatus) => {
  setUsers((prevUsers) =>
    prevUsers.map((user) =>
      user.email === email
        ? { ...user, status: newStatus }
        : user
    )
  );

 setActivities((prev) => [
  {
    title: `User ${newStatus}`,
    description: `User with email ${email} was ${newStatus.toLowerCase()}.`,
    time: "Just now",
  },
  ...prev,
]);

setSelectedUser(null);
};


const displayedHospitals = showAllHospitals
  ? hospitals
  : hospitals.slice(0, 2);

const updateStatus = (email, newStatus) => {
  setHospitals((prevHospitals) =>
    prevHospitals.map((hospital) =>
      hospital.email === email
        ? { ...hospital, status: newStatus }
        : hospital
    )
  );

 setActivities((prev) => [
  {
    title: `Hospital ${newStatus}`,
    description: `Hospital with email ${email} was ${newStatus.toLowerCase()}.`,
    time: "Just now",
  },
  ...prev,
]);

setSelectedHospital(null);
};
  

  return (
    <div className="admin-container">

      {/* Sidebar */}
      <aside className="sidebar">

        <div className="logo">
          ❤️ HemoLink
        </div>

        <p className="menu-title">MAIN MENU</p>

        <nav>
          <a href="#" className="active">📊 Dashboard</a>
          <a href="#">🏥 Hospital Management</a>
          <a href="#">👥 User Management</a>
          <a href="#">🩸 Blood Requests</a>
          <a href="#">📋 Approvals</a>
          <a href="#">📈 Reports</a>
          <a href="#">⚙️ Settings</a>
        </nav>

        <div className="sidebar-bottom">
          <a href="#">🚪 Logout</a>
        </div>

      </aside>

      {/* Main Content */}
      <main className="main-content">

        {/* Header */}
        <header className="top-header">

          <div>
            <h2>Admin Dashboard</h2>
            <p>Welcome back, Super Admin!</p>
          </div>

          <div className="header-right">
            <button className="notification">🔔</button>
            <div className="admin-profile">
              <div className="profile-icon">A</div>
              <div>
                <h4>Admin</h4>
                <span>Super Admin</span>
              </div>
            </div>
          </div>

        </header>

        {/* Dashboard Overview */}
        <section className="dashboard-section">

          <h3>Dashboard Overview</h3>
          <p className="section-description">
            Here's what's happening in your system.
          </p>

          <div className="stats-grid">

            {stats.map((item, index) => (
              <div className="stat-card" key={index}>

                <div className={`stat-icon ${item.color}`}>
                  {item.icon}
                </div>

                <div>
                  <p>{item.title}</p>
                  <h2>{item.number}</h2>
                </div>

              </div>
            ))}

          </div>

        </section>

        {/* Hospital Approvals */}
        <section className="table-section">

          <div className="table-header">
            <div>
              <h3>Hospital Approvals</h3>
              <p>Manage hospital registration requests.</p>
            </div>

            <button className="view-btn"onClick={() => setShowAllHospitals(!showAllHospitals)}>
            {showAllHospitals ? "Show Less" : "View All"}
            </button>
          </div>

          <div className="table-wrapper">
            <table>

              <thead>
                <tr>
                  <th>Hospital Name</th>
                  <th>Email</th>
                  <th>Request Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                
                    {displayedHospitals.map((hospital, index) => (
                    <tr key={index}>
                    <td>{hospital.name}</td>
                    <td>{hospital.email}</td>
                    <td>{hospital.date}</td>

                    <td>
                      <span className={`status ${hospital.status.toLowerCase()}`}>
                        {hospital.status}
                      </span>
                    </td>

                    <td>
                     <button className="action-btn" onClick={() => setSelectedHospital(hospital)}>
                     View
                     </button>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>

        </section>
        {/* Hospital Details Popup */}
{selectedHospital && (
  <div className="modal-overlay">
    <div className="modal-content">

      <h2>Hospital Details</h2>

      <p>
        <strong>Hospital Name:</strong> {selectedHospital.name}
      </p>

      <p>
        <strong>Email:</strong> {selectedHospital.email}
      </p>

      <p>
        <strong>Request Date:</strong> {selectedHospital.date}
      </p>

      <p>
        <strong>Status:</strong> {selectedHospital.status}
      </p>

      {selectedHospital.status === "Pending" && (
        <div className="modal-actions">

          <button
            className="approve-btn"
            onClick={() =>
              updateStatus(selectedHospital.email, "Approved")
            }
          >
            Approve
          </button>

          <button
            className="reject-btn"
            onClick={() =>
              updateStatus(selectedHospital.email, "Rejected")
            }
          >
            Reject
          </button>

        </div>
      )}

      <button
        className="close-btn"onClick={() => setSelectedHospital(null)}>
        Close
      </button>

    </div>
  </div>
)}
{/* User Approvals */}
<section className="approvals-section">

  <div className="section-header">
  <div>
    <h3>User Approvals</h3>
    <p>Manage user registration requests.</p>
  </div>

  <button
    className="view-btn"
    onClick={() => setShowAllUsers(!showAllUsers)}
  >
    {showAllUsers ? "Show Less" : "View All"}
  </button>
</div>

  <table>
    <thead>
      <tr>
        <th>User Name</th>
        <th>Email</th>
        <th>Registration Date</th>
        <th>Status</th>
        <th>Action</th>
      </tr>
    </thead>

 <tbody>
{displayedUsers.map((user, index) => (    <tr key={index}>
      <td>{user.name}</td>
      <td>{user.email}</td>
      <td>{user.date}</td>
      <td>
        <span className={`status ${user.status.toLowerCase()}`}>
          {user.status}
        </span>
      </td>
      <td>
        <button
          className="action-btn"
          onClick={() => setSelectedUser(user)}
        >
          View
        </button>
      </td>
    </tr>
  ))}
</tbody>
  </table>

</section>
{/* User Details Popup */}
{selectedUser && (
  <div className="modal-overlay">
    <div className="modal-content">

      <h2>User Details</h2>

      <p>
        <strong>User Name:</strong> {selectedUser.name}
      </p>

      <p>
        <strong>Email:</strong> {selectedUser.email}
      </p>

      <p>
        <strong>Registration Date:</strong> {selectedUser.date}
      </p>

      <p>
        <strong>Status:</strong> {selectedUser.status}
      </p>

      {selectedUser.status === "Pending" && (
        <div className="modal-actions">

          <button
            className="approve-btn"
           onClick={() => updateUserStatus(selectedUser.email, "Approved")}
          >
            Approve
          </button>

          <button
            className="reject-btn"
           onClick={() => updateUserStatus(selectedUser.email, "Rejected")}
          >
            Reject
          </button>

        </div>
      )}

      <button
        className="close-btn"
        onClick={() => setSelectedUser(null)}
      >
        Close
      </button>

    </div>
  </div>
)}
        {/* Recent Activities */}
        <section className="activity-section">

          <h3>Recent Activities</h3>

          {activities.map((activity, index) => (
  <div className="activity-item" key={index}>
    <span className="activity-icon">🔔</span>

    <div>
      <h4>{activity.title}</h4>
      <p>{activity.description}</p>
    </div>

    <span className="activity-time">
      {activity.time}
    </span>
  </div>
))}

        </section>

      </main>

    </div>
  );
}

export default AdminDashboard;
