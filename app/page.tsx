const PLAY_URL =
  "https://play.google.com/store/apps/dev?id=5372052753712655713";

const games = [
  {
    title: "Sticker Pop: Kids Coloring",
    description:
      "Color cute stickers by number and save animals, dinos, ABCs, and more in a playful album.",
    category: "Kids creative",
    image: "/games/sticker-pop.webp",
    href: "https://play.google.com/store/apps/details?id=com.primestudio.sticker.pop",
    accent: "yellow",
    number: "01",
  },
  {
    title: "Odyssey: Defenders of Hellas",
    description:
      "Lead Odysseus and wield divine powers in a tower defense adventure inspired by Greek mythology.",
    category: "Tower defense",
    image: "/games/odyssey.webp",
    href: "https://play.google.com/store/apps/details?id=com.primestudio.odysseyhellas",
    accent: "orange",
    number: "02",
  },
  {
    title: "Hidden Objects: Pirate Secrets",
    description:
      "Find hidden objects, explore pirate islands, and uncover secrets buried beyond the horizon.",
    category: "Hidden object",
    image: "/games/hidden-objects.webp",
    href: "https://play.google.com/store/apps/details?id=com.PrimeStudio.hidden.objects.pirate.secrets",
    accent: "blue",
    number: "03",
  },
  {
    title: "Pirate Cargo Jam",
    description:
      "Sort treasures, clear cargo jams, and solve clever matching puzzles across the seven seas.",
    category: "Casual puzzle",
    image: "/games/pirate-cargo.webp",
    href: "https://play.google.com/store/apps/details?id=com.PrimeStudio.pirate.cargo.jam",
    accent: "green",
    number: "04",
  },
  {
    title: "Mahjong Collection: Tile Game",
    description:
      "A relaxing collection of classic, color, connect, sound, and triple tile-matching modes.",
    category: "Tile & relax",
    image: "/games/mahjong.webp",
    href: "https://play.google.com/store/apps/details?id=com.PrimeStudio.mahjong.collection",
    accent: "pink",
    number: "05",
  },
  {
    title: "Zone Clash: Territory Wars 3D",
    description:
      "Draw trails, capture territory, and outsmart rivals in fast, colorful 3D arena battles.",
    category: "Arcade 3D",
    image: "/games/zone-clash.webp",
    href: "https://play.google.com/store/apps/details?id=com.PrimeStudio.zone.clash.territory.wars",
    accent: "violet",
    number: "06",
  },
];

const moreGames = [
  { title: "Kids Coloring Games", image: "/games/kids-coloring.webp" },
  { title: "Paper Folding Puzzle", image: "/games/paper-folding.webp" },
  { title: "Match 3D Blast", image: "/games/match-3d.webp" },
  { title: "Knight Cube Puzzle", image: "/games/knight-cube.webp" },
];

function GooglePlayLink({ compact = false }: { compact?: boolean }) {
  return (
    <a
      className={compact ? "play-link play-link--compact" : "play-link"}
      href={PLAY_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="View PrimeStudio 3M on Google Play"
    >
      <span className="play-triangle" aria-hidden="true" />
      <span>
        <small>Explore on</small>
        Google Play
      </span>
      <span className="link-arrow" aria-hidden="true">
        ↗
      </span>
    </a>
  );
}

const featured = [
  ["Parkour Run", "parkour-run", "icon.png", "Obstacle courses · TV preview", "Jump across floating islands, dodge obstacles and race the clock with your TV remote.", "support.html", "privacy.html"],
  ["Toy Town Karting", "toy-town-karting", "icon.png", "Family racing", "Race around toy islands and bring lost treasures home to animal friends.", "support/", "privacy/"],
  ["Dailuno", "dailuno", "logo.png", "Scheduling", "Find an open slot and book your next client in seconds.", "support/", "privacy/"],
  ["Rowumi", "rowumi", "icon.png", "Knitting", "Follow a chart and pick up right where you left off.", "support/", "privacy/"],
  ["DuoViko", "duoviko", "img/logo.png", "Photo & video", "Turn before and after photos into a video or a client report.", "support-en.html", "privacy-en.html"],
  ["Iron Rumble", "ironrumble", "icon.png", "Tank battles", "Take your tank squad into battle, even when you’re offline.", "", "privacy/"],
];

export default function Home() {
  return (
    <main>
      <nav className="site-nav" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="PrimeStudio 3M home">
          <span className="brand-mark" aria-hidden="true">
            P3
          </span>
          <span>
            PrimeStudio <strong>3M</strong>
          </span>
        </a>

        <div className="nav-links">
          <a href="#apps">Apps</a>
          <a href="#games">Games</a>
          <a href="#studio">Studio</a>
          <a href="#contact">Contact</a>
        </div>

        <a
          className="nav-cta"
          href={PLAY_URL}
          target="_blank"
          rel="noreferrer"
        >
          Google Play <span aria-hidden="true">↗</span>
        </a>
      </nav>

      <section className="shelf" id="top" aria-label="PrimeStudio 3M">
        <div className="shelf-inner">
          <div className="headline">
            <p><i /> Independent studio in Ukraine</p>
            <h1>Make. Play.<br/><em>Repeat.</em></h1>
            <div>Race a kart, count a row, book a client, show your work or command a tank. Discover our mobile apps and games.</div>
            <a href="#apps">Explore the collection <span aria-hidden="true">↓</span></a>
          </div>
          <div className="tiles" aria-label="Featured apps">
            {featured.slice(0, 4).map(([title, slug, icon]) => (
              <a key={slug} href={'/'+slug+'/'} aria-label={title}>
                <img src={'/'+slug+'/'+icon} alt="" width="210" height="210"/>
              </a>
            ))}
          </div>
        </div>
      </section>
      <section id="apps" className="catalog section-shell">
        <div className="signature"><h2>In the spotlight</h2><span>01 – 0{featured.length}</span></div>
        <div className="releases">
          {featured.map(([title, slug, icon, category, copy, support, privacy])=>(
            <article key={slug}>
              <a className="product" href={'/'+slug+'/'}>
                <img src={'/'+slug+'/'+icon} width="68" height="68" alt="" />
                <span>{category}</span><h3>{title} <b aria-hidden="true">↗</b></h3>
                <p>{copy}</p>
              </a>
              <footer><a href={'/'+slug+'/'+support}>Support</a><a href={'/'+slug+'/'+privacy}>Privacy</a></footer>
            </article>
          ))}
        </div>
      </section>

      <section className="games-section section-shell" id="games">
        <header className="section-header">
          <div>
            <p className="section-kicker">Selected releases</p>
            <h2>Tap into a new world.</h2>
          </div>
          <p>
            Try a quick puzzle, explore a hidden world or plan your next move in a strategy game.
          </p>
        </header>

        <div className="games-grid">
          {games.map((game, index) => (
            <a
              className={`game-card game-card--${game.accent} ${index < 2 ? "game-card--feature" : ""}`}
              href={game.href}
              target="_blank"
              rel="noreferrer"
              key={game.title}
              aria-label={`${game.title} on Google Play`}
            >
              <div className="game-card-top">
                <span className="game-number">{game.number}</span>
                <span className="game-category">{game.category}</span>
                <span className="game-arrow" aria-hidden="true">↗</span>
              </div>

              <div className="game-visual">
                <span className="game-halo" aria-hidden="true" />
                <img src={game.image} alt={`${game.title} app icon`} loading="lazy" />
              </div>

              <div className="game-copy">
                <h3>{game.title}</h3>
                <p>{game.description}</p>
              </div>
            </a>
          ))}
        </div>

        <div className="more-games">
          <div className="more-games-copy">
            <p className="section-kicker">And there’s more</p>
            <h3>One studio.<br />Many ways to play.</h3>
          </div>
          <div className="icon-stack" aria-label="More PrimeStudio 3M games">
            {moreGames.map((game, index) => (
              <div className="mini-game" key={game.title} style={{ "--i": index } as React.CSSProperties}>
                <img src={game.image} alt={`${game.title} app icon`} loading="lazy" />
                <span>{game.title}</span>
              </div>
            ))}
          </div>
          <GooglePlayLink compact />
        </div>
      </section>

      <section className="studio-section" id="studio">
        <div className="section-shell">
          <div className="studio-lead">
            <p className="section-kicker section-kicker--light">Our playbook</p>
            <h2>
              Built for the
              <span>one-more-level</span>
              feeling.
            </h2>
          </div>

          <div className="principles">
            <article>
              <span className="principle-number">01</span>
              <h3>Easy to enter</h3>
              <p>
                Clear ideas, intuitive controls, and satisfying feedback from
                the very first tap.
              </p>
            </article>
            <article>
              <span className="principle-number">02</span>
              <h3>Hard to put down</h3>
              <p>
                Smart challenges and polished progression that keep curiosity
                moving forward.
              </p>
            </article>
            <article>
              <span className="principle-number">03</span>
              <h3>Full of character</h3>
              <p>
                Bright worlds, expressive art, and playful details that turn a
                quick session into a small adventure.
              </p>
            </article>
          </div>
        </div>

        <div className="studio-stats">
          <div><strong>10+</strong><span>released games</span></div>
          <div><strong>Android</strong><span>and iOS</span></div>
          <div><strong>Creative</strong><span>tools for makers</span></div>
          <div><strong>Independent</strong><span>small team, big energy</span></div>
        </div>
      </section>

      <section className="contact-section section-shell" id="contact">
        <div className="contact-orb" aria-hidden="true">
          <span>3M</span>
        </div>
        <div className="contact-copy">
          <p className="section-kicker">Let’s talk</p>
          <h2>Have an idea,<br />a question, or<br />just want to say hi?</h2>
        </div>
        <div className="contact-action">
          <p>
            For support, partnerships, and everything in between, drop us a
            line. We read every message.
          </p>
          <a href="mailto:playprimeaxe@gmail.com">
            <span>playprimeaxe@gmail.com</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <footer>
        <a className="brand brand--footer" href="#top">
          <span className="brand-mark" aria-hidden="true">P3</span>
          <span>PrimeStudio <strong>3M</strong></span>
        </a>
        <p>Mobile apps & games · Ukraine</p>
        <div className="footer-links">
          <a href={PLAY_URL} target="_blank" rel="noreferrer">Google Play ↗</a>
          <a href="mailto:playprimeaxe@gmail.com">Email</a>
          <a href="#top">Back to top ↑</a>
        </div>
        <p className="copyright">© {new Date().getFullYear()} PrimeStudio 3M</p>
      </footer>
    </main>
  );
}
