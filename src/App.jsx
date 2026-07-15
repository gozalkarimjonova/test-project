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

      {/* Section 1 */}
      <section className="section">
        <h2>Welcome</h2>
        <p>
          Bu yer section qismi. Saytingiz haqida ma'lumot yozishingiz mumkin.
        </p>
        <button>Learn More</button>
      </section>

      {/* Section 2 */}
      <section className="section2">
        <h2>Our Services</h2>
        <div className="cards">
          <div className="card">
            <h3>Web Design</h3>
            <p>Chiroyli va zamonaviy sayt dizaynlari.</p>
          </div>

          <div className="card">
            <h3>Development</h3>
            <p>Tezkor va responsive web ilovalar.</p>
          </div>

          <div className="card">
            <h3>Support</h3>
            <p>Loyihalar uchun doimiy texnik yordam.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 My Website. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;