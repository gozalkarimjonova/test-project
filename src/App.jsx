import "./App.css";

function App() {
  return (
    <div>
      {/* Header */}
      <header className="header">
        <h1>My Website</h1>
        <nav>
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </nav>
      </header>

      {/* Section */}
      <section className="section">
        <h2>Welcome</h2>
        <p>
          Bu yer section qismi. Saytingiz haqida ma'lumot yozishingiz mumkin.
        </p>
        <button>Learn More</button>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 My Website. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;