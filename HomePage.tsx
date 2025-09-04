import React, { useState } from "react";

const theme = {
  primary: "#28a745", // green
  secondary: "#17a2b8", // blue
  bg: "#f8f9fa",
  cardHome: "#fff3cd", // light yellow
  cardBooks: "#d1ecf1", // light blue
  text: "#212529",
};

// Vertical navigation button with hover effect
const SideNavButton: React.FC<{ label: string; active: boolean; onClick: () => void }> = ({ label, active, onClick }) => (
  <button
    onClick={onClick}
    style={{
      display: "block",
      width: "100%",
      padding: "12px 16px",
      marginBottom: "8px",
      border: "none",
      borderLeft: active ? `5px solid ${theme.primary}` : "5px solid transparent",
      background: active ? "#e9ecef" : "transparent",
      color: active ? theme.primary : theme.text,
      fontWeight: 600,
      textAlign: "left",
      cursor: "pointer",
      transition: "all 0.3s",
    }}
    onMouseEnter={(e) => (e.currentTarget.style.background = "#f1f3f5")}
    onMouseLeave={(e) => (e.currentTarget.style.background = active ? "#e9ecef" : "transparent")}
  >
    {label}
  </button>
);

// Card component with dynamic color
const Card: React.FC<{ children: React.ReactNode; color: string }> = ({ children, color }) => (
  <div
    style={{
      background: color,
      padding: "2rem",
      borderRadius: 12,
      boxShadow: "0 6px 12px rgba(0,0,0,0.1)",
      width: "100%",
      maxWidth: 500,
      textAlign: "center",
      transition: "transform 0.2s",
    }}
  >
    {children}
  </div>
);

// Page contents with colors
const pageContent = {
  Home: <Card color={theme.cardHome}><h2 style={{ color: theme.primary }}>Welcome to My Library</h2><p>Welcome to mybooksapp a simple minimal design thats easy for everyone to use and understand📖</p></Card>,
  Books: <Card color={theme.cardBooks}><h2 style={{ color: theme.secondary }}>Books Page</h2><p><em>Page is coming...</em></p>
</Card>,
};

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<"Home" | "Books">("Home");

  return (
    <div style={{ fontFamily: "Arial, sans-serif", minHeight: "100vh", display: "flex", background: theme.bg }}>
      {/* Sidebar */}
      <aside style={{ width: 160, padding: "2rem 1rem", background: "#fff", boxShadow: "2px 0 5px rgba(0,0,0,0.05)" }}>
        {Object.keys(pageContent).map((p) => (
          <SideNavButton key={p} label={p} active={currentPage === p} onClick={() => setCurrentPage(p as "Home" | "Books")} />
        ))}
      </aside>

      {/* Main */}
      <main style={{ flex: 1, display: "flex", justifyContent: "center", alignItems: "center", padding: "2rem" }}>
        {pageContent[currentPage]}
      </main>

      {/* Footer */}
      <footer style={{ position: "absolute", bottom: 0, width: "100%", textAlign: "center", padding: "1rem", background: "#fff", borderTop: "1px solid #ddd", color: "#555" }}>
        &copy; 2025 My Library
      </footer>
    </div>
  );
};

export default App;
