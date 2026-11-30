import { getContent } from '@/lib/content'
import Menu from './Menu'
import Week from './Week'
import Today from './Today'

export const dynamic = 'force-dynamic'

export default async function Home() {
  const { settings: s, stops, menu } = await getContent()
  const d = new Date()
  const serverDay = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][d.getDay()]
  const serverYmd = d.toISOString().slice(0, 10)

  return (
    <main className="site">
      {s.announcement ? <div className="announce">{s.announcement}</div> : null}

      <header className="hero">
        <img className="hero-img" src={s.heroImage} alt="" />
        <nav className="nav wrap">
          <div className="brand">
            <span className="mark">S&amp;S</span>
            <span>Smoke &amp; Salsa</span>
          </div>
          <div className="links">
            <a href="#week">This week</a>
            <a href="#menu">Menu</a>
            <a href="#about">About</a>
            <a href="#catering">Catering</a>
          </div>
        </nav>
        <div className="hero-in wrap">
          <div className="hcopy">
            <div className="kicker">FOOD TRUCK · TACOS &amp; SMASH BURGERS</div>
            <h1>{s.heroTitle}</h1>
            {s.heroText ? <p>{s.heroText}</p> : null}
          </div>

          <Today s={s} stops={stops} serverDay={serverDay} serverYmd={serverYmd} />
        </div>
      </header>

      <section id="week" className="wrap sec">
        <div className="sec-head">
          <h2>Find us this week</h2>
          <p>Same spots every week. Changes are posted here first.</p>
        </div>
        <Week stops={stops} />
      </section>

      <section id="menu" className="menu-sec">
        <div className="wrap">
          <Menu items={menu} />
        </div>
      </section>

      <section id="about" className="wrap sec about">
        <img src={s.aboutImage} alt="" />
        <div>
          <div className="kicker dark">OUR STORY</div>
          <h2>{s.aboutTitle}</h2>
          <p>{s.aboutText}</p>
          <div className="facts">
            <div><b>6 hrs</b><span>smoke time</span></div>
            <div><b>7</b><span>spots a week</span></div>
            <div><b>100%</b><span>salsa from scratch</span></div>
          </div>
        </div>
      </section>

      <section id="catering" className="wrap">
        <div className="cater">
          <div>
            <h2>Book the truck</h2>
            <p>{s.cateringText}</p>
          </div>
          <a className="btn yellow" href={'mailto:' + s.email}>Ask for a quote →</a>
        </div>
      </section>

      <footer className="foot">
        <div className="wrap foot-in">
          <div className="brand">
            <span className="mark">S&amp;S</span>
            <span>Smoke &amp; Salsa</span>
          </div>
          <div>{s.email}</div>
        </div>
        <div className="wrap credit">
          Demo website by <a href="https://www.facebook.com/profile.php?id=61594388112794">WebNest Studio</a> · brand and content are made up
        </div>
      </footer>
    </main>
  )
}
