import { useEffect, useRef, useState } from 'react'
import LaserFlow from './components/LaserFlow'
import SplitText from './components/SplitText'
import GlassSurface from './components/GlassSurface'

const projects = [
  {
    id: '01', type: 'AI FILM · 2026', title: 'Soft Signal',
    desc: '一场关于人工记忆与自然光的动态影像实验。',
    className: 'project project--wide',
    video: 'https://videos.pexels.com/video-files/3130284/3130284-hd_1920_1080_30fps.mp4',
    poster: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1800&q=80',
  },
  {
    id: '02', type: 'VISUAL IDENTITY · 2025', title: 'Form of Warmth',
    desc: '为未来生活方式品牌构建的柔性视觉系统。',
    className: 'project project--tall',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: '03', type: 'GENERATIVE POSTER · 2026', title: 'Unreal Bloom',
    desc: '算法生成的花与微观宇宙，持续生长的数字海报。',
    className: 'project project--square',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=85',
  },
]

function Arrow({ down = false }) {
  return <span aria-hidden="true" className={down ? 'arrow arrow--down' : 'arrow'}>↗</span>
}

function Nav() {
  const [open, setOpen] = useState(false)
  const links = [['关于我', 'about'], ['作品案例', 'work'], ['互动体验', 'play'], ['联系方式', 'contact']]
  const go = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setOpen(false) }
  return (
    <header className="nav-wrap">
      <nav className="nav glass" aria-label="主导航">
        <button className="brand" onClick={() => go('top')} aria-label="返回首页">
          <span className="brand-dot" /> ZHENDONG’S SPACE
        </button>
        <div className={`nav-links ${open ? 'is-open' : ''}`}>
          {links.map(([label, id]) => <button key={id} onClick={() => go(id)}>{label}<span>0{links.findIndex(x => x[1] === id) + 1}</span></button>)}
        </div>
        <button className="menu" onClick={() => setOpen(v => !v)} aria-expanded={open} aria-label="切换菜单">{open ? 'CLOSE' : 'MENU'}</button>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <video className="hero-video" autoPlay muted loop playsInline poster="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2000&q=85">
        <source src="https://videos.pexels.com/video-files/3129595/3129595-hd_1920_1080_25fps.mp4" type="video/mp4" />
      </video>
      <div className="hero-veil" />
      <div className="hero-orb" />
      <div className="hero-content shell">
        <div className="hero-kicker"><span>AI DESIGNER</span><span>SHANGHAI · CN</span></div>
        <h1>
          <SplitText tag="span" text="Design the" className="hero-line hero-line--primary" delay={52} duration={0.9} from={{ opacity: 0, y: 74 }} to={{ opacity: 1, y: 0 }} rootMargin="0px" />
          <SplitText tag="em" text="unseen." className="hero-line hero-line--accent" delay={68} duration={1.05} from={{ opacity: 0, y: 92 }} to={{ opacity: 1, y: 0 }} rootMargin="0px" />
        </h1>
        <div className="hero-bottom">
          <p>用人工智能、视觉叙事与交互设计，<br />塑造有温度的未来体验。</p>
          <a href="#about" className="round-link" aria-label="向下浏览"><Arrow down /></a>
        </div>
      </div>
      <div className="hero-index">PORTFOLIO / 2026</div>
    </section>
  )
}

function About() {
  return (
    <section className="about section shell" id="about">
      <div className="section-label"><span>01</span> ROLE / 角色介绍</div>
      <div className="about-grid">
        <h2>我在理性算法与<br /><i>感性直觉</i>之间工作。</h2>
        <div className="about-copy">
          <p>我是 Zhendong，一名 AI 设计师。我关注技术如何不着痕迹地进入日常，也相信真正先进的体验，应该先让人感到自然、温暖与被理解。</p>
          <p>从视觉概念到动态影像，从品牌系统到交互原型，我把 AI 当作一种新的感官，而不只是一件工具。</p>
        </div>
      </div>
      <div className="capabilities">
        <div><b>01</b><span>AI Art Direction</span><small>视觉概念 / 创意指导</small></div>
        <div><b>02</b><span>Motion & Film</span><small>动态影像 / 叙事表达</small></div>
        <div><b>03</b><span>Digital Experience</span><small>交互体验 / 创意技术</small></div>
      </div>
      <div className="status glass"><span className="pulse" /> OPEN FOR SELECTED PROJECTS <b>2026</b></div>
    </section>
  )
}

function Work() {
  const moveGlassLens = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const lens = event.currentTarget.querySelector('.project-glass-overlay')
    lens?.style.setProperty('--glass-x', `${event.clientX - rect.left}px`)
    lens?.style.setProperty('--glass-y', `${event.clientY - rect.top}px`)
  }
  return (
    <section className="work section" id="work">
      <div className="shell">
        <div className="section-head">
          <div className="section-label section-label--light"><span>02</span> SELECTED WORK / 作品案例</div>
          <p>影像 · 视觉 · 实验</p>
        </div>
        <h2 className="work-title">Selected<br /><i>Works</i></h2>
        <div className="project-grid">
          {projects.map((item) => (
            <article className={item.className} key={item.id}>
              <div className="project-media" onPointerMove={moveGlassLens}>
                {item.video ? <video autoPlay muted loop playsInline poster={item.poster}><source src={item.video} type="video/mp4" /></video> : <img src={item.image} alt={item.title} loading="lazy" />}
                <div className="project-wash" />
                <GlassSurface width={280} height={280} borderRadius={999} blur={9} brightness={72} opacity={0.76} backgroundOpacity={0.08} saturation={1.6} distortionScale={-88} redOffset={0} greenOffset={10} blueOffset={20} mixBlendMode="screen" className="project-glass-overlay"><span className="glass-lens-mark">VIEW</span></GlassSurface>
                <GlassSurface width={64} height={64} borderRadius={999} blur={8} brightness={72} backgroundOpacity={0.07} saturation={1.5} distortionScale={-58} redOffset={0} greenOffset={6} blueOffset={12} mixBlendMode="screen" className="project-action-glass">
                  <button aria-label={`查看 ${item.title}`}><Arrow /></button>
                </GlassSurface>
                <span className="project-no">{item.id}</span>
              </div>
              <div className="project-meta"><div><small>{item.type}</small><h3>{item.title}</h3></div><p>{item.desc}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function LightPlayground() {
  const area = useRef(null)
  const [point, setPoint] = useState({ x: 64, y: 42 })
  const [active, setActive] = useState(false)
  const move = (e) => {
    const r = area.current.getBoundingClientRect()
    const x = Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100))
    const y = Math.max(0, Math.min(100, ((e.clientY - r.top) / r.height) * 100))
    area.current.style.setProperty('--x', `${x}%`)
    area.current.style.setProperty('--y', `${y}%`)
    setPoint({ x, y })
    setActive(true)
  }
  return (
    <section className="play section shell" id="play">
      <div className="section-label"><span>03</span> INTERACTIVE / 互动体验</div>
      <div className="play-head"><h2>Touch the<br /><i>light.</i></h2><p>移动指针，改变光的方向。<br />一次关于直觉、能量与共创的微型实验。</p></div>
      <div ref={area} className={`playground ${active ? 'is-active' : ''}`} onPointerMove={move} onPointerDown={move} onPointerLeave={() => setActive(false)} style={{'--x': `${point.x}%`, '--y': `${point.y}%`}}>
        <img className="reveal-image reveal-image--dim" src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=2200&q=88" alt="AI 视觉实验场景" />
        <img className="reveal-image reveal-image--bright" src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=2200&q=88" alt="" aria-hidden="true" />
        <LaserFlow color="#ffb238" horizontalBeamOffset={0.05} verticalBeamOffset={0.06} wispDensity={1.25} flowSpeed={0.46} mouseSmoothTime={0.12} />
        <div className="play-grid" />
        <div className="play-glass glass"><small>GENERATIVE FIELD / 001</small><strong>MOVE<br />TO<br />REVEAL</strong><span>X {Math.round(point.x)} · Y {Math.round(point.y)}</span></div>
        <div className="cursor-ring" />
        <div className="mode">LIGHT REVEAL <span>●</span></div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <footer className="contact" id="contact">
      <div className="contact-glow" />
      <div className="shell contact-inner">
        <div className="section-label section-label--light"><span>04</span> CONTACT / 联系方式</div>
        <p className="contact-intro">有一个想法正在发光？</p>
        <a className="contact-title" href="mailto:hello@zhendong.space">Let’s make it<br /><i>visible.</i><Arrow /></a>
        <div className="contact-row">
          <a href="mailto:hello@zhendong.space"><small>EMAIL</small>hello@zhendong.space</a>
          <a href="tel:+8613800002026"><small>PHONE</small>+86 138 0000 2026</a>
          <div><small>BASED IN</small>Shanghai · Available worldwide</div>
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>BACK TO TOP ↑</button>
        </div>
        <div className="copyright"><span>© 2026 ZHENDONG’S SPACE</span><span>DESIGNED WITH HUMAN INTUITION + AI</span></div>
      </div>
    </footer>
  )
}

export default function App() {
  useEffect(() => {
    const onScroll = () => document.documentElement.style.setProperty('--scroll', `${window.scrollY / (document.body.scrollHeight - innerHeight)}`)
    onScroll(); addEventListener('scroll', onScroll, { passive: true }); return () => removeEventListener('scroll', onScroll)
  }, [])
  return <><div className="scroll-line" /><Nav /><main><Hero /><About /><Work /><LightPlayground /></main><Contact /></>
}
