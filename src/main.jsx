import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Menu, X, ArrowUpRight, ArrowRight, Waves, Music2, Coffee, PawPrint, Wifi, Wind, Droplets, Car, Sun, MapPin, Instagram, MessageCircle, ChevronDown, Play } from 'lucide-react';
import './style.css';
import cottage from './assets/cottage-front.webp';
import palms from './assets/palm-garden.webp';
import bath from './assets/bathroom.webp';
import bambooRoom from './assets/bamboo-bedroom.webp';
import bambooHut from './assets/bamboo-hut.webp';
import whiteRoom from './assets/white-bedroom.webp';
import entrance from './assets/entrance.webp';
import beach from './assets/beach-view.webp';
import tuesday from './assets/tuesday-live.webp';
import bassRustic from './assets/bass-rustic.webp';
import techno from './assets/techno-zoom.webp';
import djNight from './assets/dj-night.webp';
import bassMusic from './assets/bass-music.webp';

const PHONE = '918699979918';
const wa = (message) => `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
const events = [
  { image: tuesday, title: 'Tuesday Live', type: 'LIVE MUSIC', desc: 'An easy-going evening of live music by the sea. Featuring Vir and Wumbaya.', message: 'Hi Tiki Beach! I would like to know about your Tuesday Live music nights.' },
  { image: techno, title: 'Techno Zoom', type: 'ELECTRONIC • COMMUNITY', desc: 'Deep rhythms, psychedelic sounds and a dance floor built around connection.', message: 'Hi Tiki Beach! I would like to know about upcoming Techno Zoom events.' },
  { image: bassRustic, title: 'Bass Rustic', type: 'BASS CULTURE', desc: 'A night for bass lovers — dubstep, drum & bass and jungle sounds.', message: 'Hi Tiki Beach! Please share details about upcoming Bass Rustic nights.' },
  { image: bassMusic, title: 'Bass Music Sessions', type: 'UNDERGROUND SOUNDS', desc: 'Discover the underground side of Goa with selectors and sound-system culture.', message: 'Hi Tiki Beach! I am interested in your upcoming bass music sessions.' },
];
const gallery = [cottage, palms, bambooRoom, bambooHut, whiteRoom, beach, entrance, bath];
function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightbox, setLightbox] = useState(null);
  const [activeFilter, setActiveFilter] = useState('ALL MOMENTS');
  const nav = [['Stay','stay'],['The Tiki Vibe','vibe'],['Events','events'],['Gallery','gallery'],['Find Us','contact']];
  const go = (id) => { setMenuOpen(false); document.getElementById(id)?.scrollIntoView({behavior:'smooth'}); };
  return <>
    <div className="announcement"><span>MANDREM, NORTH GOA</span><i>✳</i><span>STAY A LITTLE LONGER. DANCE A LITTLE LATER.</span><i>✳</i><a href={wa('Hi Tiki Beach! I would like to enquire about a stay.')} target="_blank" rel="noreferrer">PLAN YOUR ESCAPE <ArrowUpRight size={13}/></a></div>
    <header className="header">
      <a className="brand" href="#top" onClick={e=>{e.preventDefault();go('top')}}><span className="brand-mark">T<span>✳</span></span><span className="brand-name">TIKI <small>BEACH HUT</small></span></a>
      <nav className={menuOpen?'nav nav-open':'nav'}>{nav.map(([label,id])=><button key={id} onClick={()=>go(id)}>{label}</button>)}<a className="nav-book" href={wa('Hi Tiki Beach! I would like to enquire about booking a stay.')} target="_blank" rel="noreferrer">BOOK YOUR STAY <ArrowUpRight size={15}/></a></nav>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X/>:<Menu/>}</button>
    </header>
    <main id="top">
      <section className="hero">
        <img className="hero-img" src={beach} alt="A sunny beachside view from Tiki Beach Hut" />
        <div className="hero-shade" />
        <div className="hero-content">
          <div className="eyebrow light"><span/> YOUR LITTLE CORNER OF NORTH GOA <span/></div>
          <h1>Salt in the air.<br/><em>Music in your soul.</em></h1>
          <p>Beachside stays, slow mornings and nights that find their own rhythm. Welcome to Tiki.</p>
          <div className="hero-actions"><a className="btn btn-lime" href={wa('Hi Tiki Beach! I would like to check stay availability.')} target="_blank" rel="noreferrer">FIND YOUR STAY <ArrowUpRight size={17}/></a><button className="text-link" onClick={()=>go('vibe')}><span className="play"><Play size={13} fill="currentColor"/></span> GET THE TIKI FEEL</button></div>
        </div>
        <div className="hero-stamp"><span>MANDREM</span><b>GOA</b><small>15°39' N · 73°43' E</small></div>
        <div className="hero-bottom"><span>STAY / EAT / DANCE</span><span>SCROLL TO EXPLORE <ChevronDown size={15}/></span><span>EST. BY THE SEA</span></div>
      </section>
      <section className="intro section-pad" id="vibe">
        <div className="intro-kicker"><span className="kicker-line"/> A BEACH STATE OF MIND</div>
        <div className="intro-grid"><h2>Not just a place<br/>to stay. <em>A place<br/>to feel.</em></h2><div className="intro-copy"><p className="lead">Some places have a way of making you forget what day it is. Tiki Beach Hut is one of them.</p><p>Tucked among the palms in Mandrem, our little beach hideaway brings together laid-back stays, an ocean-view cafe and a lively calendar of music, dance and good company.</p><button className="under-link" onClick={()=>go('stay')}>DISCOVER THE STAY <ArrowUpRight size={15}/></button></div></div>
        <div className="vibe-strip"><div><Waves/><b>BEACH DAYS</b><small>Sand between your toes</small></div><div><Coffee/><b>CAFE MOMENTS</b><small>Good food, ocean views</small></div><div><Music2/><b>AFTER-DARK</b><small>Music that moves you</small></div><div><Sun/><b>SLOW LIVING</b><small>Take the day as it comes</small></div></div>
      </section>
      <section className="stay-section section-pad" id="stay">
        <div className="section-heading"><div><div className="intro-kicker"><span className="kicker-line"/> YOUR STAY, YOUR WAY</div><h2>Find your <em>hideaway.</em></h2></div><p>Simple comforts, natural textures and the kind of setting that makes you want to stay one more night.</p></div>
        <div className="stay-grid">
          <article className="stay-card stay-large"><div className="stay-image"><img src={cottage} alt="White beach cottage with tiled roof"/><span className="image-tag">THE CLASSIC</span></div><div className="stay-info"><div><h3>Beach Cottages</h3><p>Whitewashed walls, a terracotta roof and your own little porch to ease into the day.</p></div><div className="stay-foot"><span>2 ADULTS · UP TO 3 WITH EXTRA BEDDING</span><a href={wa('Hi Tiki Beach! I am interested in booking a beach cottage. Please share rates and availability.')} target="_blank" rel="noreferrer">ENQUIRE <ArrowUpRight size={15}/></a></div></div></article>
          <article className="stay-card"><div className="stay-image"><img src={bambooHut} alt="A-frame bamboo beach hut"/><span className="image-tag">THE TROPICAL ESCAPE</span></div><div className="stay-info"><div><h3>Bamboo Huts</h3><p>A cosy, character-filled hideaway wrapped in natural bamboo and tropical greenery.</p></div><div className="stay-foot"><span>2 ADULTS · UP TO 3 WITH EXTRA BEDDING</span><a href={wa('Hi Tiki Beach! I am interested in booking a bamboo hut. Please share rates and availability.')} target="_blank" rel="noreferrer">ENQUIRE <ArrowUpRight size={15}/></a></div></div></article>
        </div>
        <div className="amenities"><span className="amenities-title">THE LITTLE COMFORTS</span><div><Wind/> AIR CONDITIONING</div><div><Wifi/> WI-FI</div><div><Droplets/> HOT WATER</div><div><PawPrint/> PET & KID FRIENDLY</div><div><Car/> PARKING</div><div><Sun/> HOUSEKEEPING</div></div>
      </section>
      <section className="experience">
        <div className="experience-photo"><img src={palms} alt="Palm trees and hammock at Tiki Beach Hut"/><div className="photo-note">TAKE IT SLOW <span>☼</span></div></div>
        <div className="experience-copy"><div className="intro-kicker light"><span className="kicker-line"/> MORE THAN A BEACH STAY</div><h2>Daydreams<br/>by day. <em>Good<br/>stories by night.</em></h2><p>Ease into the afternoon at our ocean-view cafe. Stretch out on a beach sunbed, gather your people for a pre-booked BBQ, then let the evening take you wherever the music goes.</p><div className="experience-list"><div><span>01</span><b>OCEAN-VIEW CAFE</b><ArrowUpRight/></div><div><span>02</span><b>BEACH SUNBEDS</b><ArrowUpRight/></div><div><span>03</span><b>BBQ ON PRE-BOOKING</b><ArrowUpRight/></div><div><span>04</span><b>DJ SUNDOWNERS & REGGAE NIGHTS</b><ArrowUpRight/></div></div><a className="btn btn-lime" href={wa('Hi Tiki Beach! Please share details about the cafe, beach experiences and BBQ.')} target="_blank" rel="noreferrer">ASK US WHAT'S ON <ArrowUpRight size={16}/></a></div>
      </section>
      <section className="events-section section-pad" id="events">
        <div className="events-top"><div><div className="intro-kicker"><span className="kicker-line"/> THE NIGHT HAS A NAME</div><h2>Meet us <em>after sunset.</em></h2></div><div className="events-intro"><p>Live sets, deep bass, techno journeys and spontaneous dance-floor moments. At Tiki, the soundtrack is always evolving.</p><a className="under-link" href={wa('Hi Tiki Beach! Please send me your upcoming events and party schedule.')} target="_blank" rel="noreferrer">ASK FOR UPCOMING EVENTS <ArrowUpRight size={15}/></a></div></div>
        <div className="event-grid">{events.map((ev,i)=><article className="event-card" key={ev.title}><button className="poster-button" onClick={()=>setLightbox(ev.image)} aria-label={`View ${ev.title} poster`}><img src={ev.image} alt={`${ev.title} event poster`}/><span className="poster-open"><ArrowUpRight/></span></button><div className="event-meta"><span>{ev.type}</span><span>0{i+1} / 04</span></div><h3>{ev.title}</h3><p>{ev.desc}</p><a href={wa(ev.message)} target="_blank" rel="noreferrer" className="event-link">EVENT ENQUIRY <ArrowUpRight size={15}/></a></article>)}</div>
        <div className="events-note"><Music2/><span>Event dates and line-ups change. Message us for the latest schedule.</span><a href={wa('Hi Tiki Beach! What events are coming up next?')} target="_blank" rel="noreferrer">WHAT'S NEXT? <ArrowUpRight size={14}/></a></div>
      </section>
      <section className="gallery-section section-pad" id="gallery"><div className="gallery-head"><div><div className="intro-kicker"><span className="kicker-line"/> A LITTLE LOOK AROUND</div><h2>Postcards from <em>Tiki.</em></h2></div><p>Come for the view. Stay for the feeling.</p></div><div className="gallery-grid">{gallery.map((src,i)=><button className={`gallery-item gallery-${i+1}`} key={src} onClick={()=>setLightbox(src)} aria-label={`Open gallery image ${i+1}`}><img src={src} alt={['Beach cottage','Palm garden','Bamboo bedroom','Bamboo hut','White bedroom','Beach view','Property entrance','Bathroom'][i]}/><span>0{i+1} <ArrowUpRight size={15}/></span></button>)}</div></section>
      <section className="location-section" id="contact"><div className="location-left"><div className="intro-kicker light"><span className="kicker-line"/> YOUR GOA STORY STARTS HERE</div><h2>See you where<br/><em>the palms sway.</em></h2><p>Mandrem, North Goa, India</p><div className="location-actions"><a className="btn btn-lime" href={wa('Hi Tiki Beach! I would like to plan a stay. Please help me with availability and rates.')} target="_blank" rel="noreferrer"><MessageCircle size={17}/> BOOK ON WHATSAPP <ArrowUpRight size={16}/></a><a className="location-link" href="https://www.google.com/maps/search/?api=1&query=Tiki+Beach+Mandrem+Goa" target="_blank" rel="noreferrer"><MapPin size={16}/> FIND US ON MAPS</a></div><div className="contact-number">+91 86999 79918</div></div><div className="location-right"><img src={beach} alt="Beach near Tiki Beach Hut"/><div className="location-card"><span>THE TIKI WAY</span><b>Stay a little.<br/>Feel a lot.</b><small>MANDREM · GOA</small></div></div></section>
    </main>
    <footer className="footer"><a className="brand footer-brand" href="#top"><span className="brand-mark">T<span>✳</span></span><span className="brand-name">TIKI <small>BEACH HUT</small></span></a><span className="footer-line">SANDY FEET. OPEN HEARTS. GOOD MUSIC.</span><div className="footer-right"><a href="https://www.instagram.com/tikibeachgoa/" target="_blank" rel="noreferrer"><Instagram size={17}/> INSTAGRAM</a><span>© TIKI BEACH HUT</span></div></footer>
    <a className="floating-wa" href={wa('Hi Tiki Beach! I would like to enquire about a booking.')} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle/><span>LET'S CHAT</span></a>
    {lightbox && <div className="lightbox" onClick={()=>setLightbox(null)}><button className="lightbox-close" onClick={()=>setLightbox(null)} aria-label="Close"><X/></button><img src={lightbox} alt="Expanded Tiki Beach Hut gallery image" onClick={e=>e.stopPropagation()}/></div>}
  </>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
