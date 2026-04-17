import "./Navbar.css";

export default function Navbar() {
  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    window.location.href = "/";
  };

  return (
    <div className="navbar">
      <h2 className="logo">Order Tracker</h2>

      <div className="nav-links">
        <a href="/orders">Orders</a>
        <a href="/create">Create</a>
       
        <button onClick={handleLogout}>Logout</button>
      
      </div>
    </div>
  );
}