import './App.css'

function App() {

  return (
    <div className="app-shell">

      {/* Navigation Bar */}

      <header className="navbar">

        <a href="#home" className="brand">
          BHARAT<span>SIMULATOR</span>
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#games">Game Modes</a>
          <a href="#about">About</a>
        </nav>

        <div className="nav-actions">
          <a href="#games">Explore Games</a>
          <button type="button">Sign In</button>
        </div>

      </header>


      {/* Hero Section */}

      <main>

        <section className="hero-section" id="home">

          <div className="hero-content">

            <p className="eyebrow">
              🇮🇳 LEARN • DECIDE • EXPERIENCE
            </p>

            <h1>
              Understand Democracy.
              <br />
              <span>Experience Governance.</span>
            </h1>

            <p className="hero-description">
              Explore India's democratic system through
              interactive simulations. Make decisions,
              understand their impact and learn how
              governance works.
            </p>

            <a href="#games" className="primary-button">
              Explore Simulations →
            </a>

          </div>


          <div className="hero-panel">

            <p>YOUR SIMULATION JOURNEY</p>

            <div className="stat-grid">

              <div className="stat-card">
                <h2>01</h2>
                <p>Election</p>
              </div>

              <div className="stat-card">
                <h2>02</h2>
                <p>Budget</p>
              </div>

              <div className="stat-card">
                <h2>03</h2>
                <p>Parliament</p>
              </div>

              <div className="stat-card">
                <h2>04</h2>
                <p>Governance</p>
              </div>

            </div>

          </div>

        </section>


        {/* Game Modes */}

        <section className="game-section" id="games">

          <div className="section-heading">

            <p>EXPLORE THE EXPERIENCE</p>

            <h2>Choose Your Simulation</h2>

            <span>
              Learn how democratic institutions and
              governance work through interactive scenarios.
            </span>

          </div>


          <div className="game-grid">

            <article className="game-card">

              <div className="game-icon">🗳️</div>

              <h3>Election Simulator</h3>

              <p>
                Explore how elections work through
                fictional candidates and constituencies.
              </p>

              <a href="#games">Coming Soon →</a>

            </article>


            <article className="game-card">

              <div className="game-icon">💰</div>

              <h3>Budget Simulator</h3>

              <p>
                Allocate a fictional public budget
                and understand economic trade-offs.
              </p>

              <a href="#games">Coming Soon →</a>

            </article>


            <article className="game-card">

              <div className="game-icon">🏛️</div>

              <h3>Parliament Simulator</h3>

              <p>
                Understand parliamentary debates,
                legislative processes and lawmaking.
              </p>

              <a href="#games">Coming Soon →</a>

            </article>

          </div>

        </section>


        {/* About Section */}

        <section className="about-section" id="about">

          <h2>Democracy, Made Interactive.</h2>

          <p>
            Bharat Simulator is an educational simulation
            platform designed to make civic learning
            interactive, engaging and accessible.
          </p>

        </section>

      </main>


      {/* Footer */}

      <footer className="footer">

        <p>
          ©️ 2026 Bharat Simulator. An educational
          simulation platform.
        </p>

      </footer>

    </div>
  )
}

export default App