"use client";

import { useEffect, useRef, useState } from "react";
import { Building2, ChevronDown, Compass, Fuel, Handshake, MapPin, Menu, ShieldCheck, Truck, X } from "lucide-react";
import { Gallery, Contact } from "../components/Widgets";
import { company, values } from "../content/company";
import { scenes } from "../content/scenes";
import "./singles.css";

type SectionLink = [string, string];
const links: SectionLink[] = [["About", "about"], ["Services", "services"], ["Fuel stations", "network"], ["HSE", "hse"], ["Contact", "contact"]];
const principles = [
  ["Vision", company.vision],
  ["Mission", company.mission],
  ["Core values", values.map(value => value.title).join(", ") + ". Each informs how a proposed forecourt is planned and described."],
];
const quickLinks = [
  { icon: Building2, label: "Company profile", target: "about" },
  { icon: Fuel, label: "Proposed services", target: "services" },
  { icon: Handshake, label: "Business enquiries", target: "business" },
];
const offerings = [
  { icon: Fuel, name: "Retail fuels", body: "Petrol and high-speed diesel are under consideration. Each future listing would identify the grades available at that site." },
  { icon: Truck, name: "Commercial transport", body: "The proposed fleet information service would help transport operators check vehicle access and fuel availability before a journey." },
  { icon: Handshake, name: "Dealer enquiries", body: "A proposed enquiry route for landowners and prospective dealers to discuss site suitability and the assessment process." },
];
function Photo({ n, eager = false, className = "" }: { n: number; eager?: boolean; className?: string }) {
  return <img className={className} src={`/images/scene-${n}.webp`} srcSet={`/images/scene-${n}-sm.webp 720w, /images/scene-${n}.webp 1440w`} sizes="(max-width:760px) 100vw, 70vw" alt={scenes[n - 1].alt} loading={eager ? "eager" : "lazy"} decoding="async" fetchPriority={eager ? "high" : "auto"} width={1280} height={720}/>;
}
function Brand() {
  return <a className="sg-brand" href="#top" aria-label="Jandran, back to top"><img src="/brand/logo.webp" width={130} height={65} alt="Jandran"/></a>;
}
function Nav({ id }: { id: number }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const escape = (e: KeyboardEvent) => { if (e.key === "Escape") {setOpen(false); button.current?.focus();} };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [open]);
  return <header className="sg-header">
    <div className="sg-navinner"><Brand/>
      {id === 3 && <span className="sg-brandnote">Petroleum services<br/>Pakistan</span>}
      <button type="button" className="sg-menu" ref={button} aria-expanded={open} aria-controls="primary-links" onClick={() => setOpen(!open)}>{open ? <X size={20}/> : <Menu size={20}/>} {open ? "Close" : "Menu"}</button>
      <nav id="primary-links" className={open ? "sg-links sg-open" : "sg-links"} aria-label="Primary">{links.map(([title, slug]) => <a key={slug} href={`#${slug}`} onClick={() => setOpen(false)}>{title}</a>)}</nav>
    </div>
  </header>;
}
function Label({children}:{children:React.ReactNode}) {return <p className="sg-label">{children}</p>;}
function Proposals() {
  return <div className="sg-offerings">{offerings.map(({icon:Icon,name,body})=><article key={name}><Icon size={28} strokeWidth={1.5} aria-hidden="true"/><h3>{name}</h3><p>{body}</p></article>)}</div>;
}
function Values() {
  return <div className="sg-values">{principles.map(([title,body])=><div key={title}><h3>{title}</h3><p>{body}</p></div>)}</div>;
}
function Network() {
  return <><Label>Fuel stations &amp; retail network</Label><h2>Before you pull in.</h2><p>A future station guide would let motorists check the city, access, opening hours, fuel grades and facilities for each confirmed location. Operational locations are awaiting confirmation.</p></>;
}
function Safety() {
  return <><Label>Health, safety &amp; environment</Label><h2>Care on the forecourt.</h2><p>Driver circulation, pedestrian routes and clearly marked service areas are priorities in the proposed forecourt brief. Site-specific HSE information will follow management review.</p></>;
}
function Partners() {
  return <><Label>Business opportunities</Label><h2>Start a site conversation.</h2><p>Landowners, prospective dealers and commercial operators can explore the enquiry process. Eligibility, commercial terms and any application window require management approval.</p><a className="sg-textlink" href="#contact">View the enquiry form</a></>;
}
function GalleryBlock() {return <section className="sg-wrap sg-widget" id="gallery"><Label>Visual study</Label><h2>Forecourt gallery.</h2><p>Illustrative imagery for design review.</p><Gallery/></section>;}
function ContactBlock() {return <section className="sg-wrap sg-widget" id="contact"><Label>Contact Jandran</Label><h2>Make an enquiry.</h2><p>Try the demonstration form using sample details.</p><Contact/></section>;}
function Footer({id}:{id:number}) {
  return <footer className="sg-footer"><div className="sg-wrap"><div className="sg-footidentity">{id !== 2 && <Brand/>}<strong>{company.name}</strong></div><div><a href="/">Design showcase</a><a href="#top">Back to top</a></div><small>{company.notice}</small></div></footer>;
}
function Trust() {
  return <>
    <section className="sg-trusthero"><div className="sg-wrap">
      <div className="sg-trustintro"><Label>Petroleum services · Pakistan</Label><h1>The forecourt,<br/><em>considered.</em></h1><p>An introduction to Jandran Petroleum Services and its plans for fuel retail in Pakistan.</p><a className="sg-btn" href="#about">Explore Jandran</a></div>
      <figure><Photo n={1} eager/><figcaption>Forecourt design study · Illustrative</figcaption></figure>
    </div></section>
    <div className="sg-quick"><nav className="sg-wrap" aria-label="Explore by interest">{quickLinks.map(({icon:Icon,label,target})=><a key={target} href={`#${target}`}><Icon aria-hidden="true" size={23}/>{label}</a>)}</nav></div>
    <section className="sg-wrap sg-block" id="about"><div className="sg-lead"><div><Label>About Jandran</Label><h2>A company taking shape.</h2></div><p>Jandran Petroleum Services (Pvt) Ltd intends to operate in Pakistan. Its proposed retail approach starts with what drivers need to know before they enter a station and what partners need to evaluate a site.</p></div><Values/></section>
    <section className="sg-tint" id="services"><div className="sg-wrap sg-block"><Label>Products &amp; services</Label><h2>Areas under consideration.</h2><Proposals/></div></section>
    <section className="sg-wrap sg-block sg-split" id="network"><div><Network/></div><aside><Compass size={32}/><h3>Why Jandran?</h3><p>The proposed station guide brings access, fuels and facilities together so a visitor can make an informed stop.</p></aside></section>
    <div className="sg-deep"><div className="sg-wrap sg-block sg-pair"><section id="hse"><Safety/></section><section id="business"><Partners/></section></div></div>
    <GalleryBlock/><ContactBlock/>
  </>;
}
function Premium() {
  return <>
    <section className="sg-film"><Photo n={2} eager/><div className="sg-wrap sg-filmcontent"><Label>Jandran Petroleum Services · Pakistan</Label><h1>The road<br/><em>after dusk.</em></h1><p>A design study of light, space and service for a proposed Pakistani forecourt.</p><a href="#about" className="sg-btn">Discover the company</a></div><span className="sg-filmcaption">Illustrative forecourt study</span></section>
    <section id="about" className="sg-wrap sg-editorial"><Label>The company</Label><div><h2>A moment between journeys.</h2><p>For a motorist, a forecourt is a brief stop. For a transport operator, it can shape the rest of a route. Jandran Petroleum Services (Pvt) Ltd is exploring how a proposed retail operation in Pakistan could serve both.</p></div></section>
    <div className="sg-wrap sg-premvalues"><Label>Vision, mission &amp; values · draft</Label><Values/></div>
    <section id="services" className="sg-wrap sg-block"><Label>Products &amp; services</Label><h2>The proposed offering.</h2><Proposals/></section>
    <div className="sg-band"><Photo n={1}/><section id="network"><Network/></section></div>
    <section id="hse" className="sg-wrap sg-block sg-pair"><div><Safety/></div><div><Label>Why Jandran?</Label><h2>Designed for the driver.</h2><p>Legible signs, clear approaches and accessible station information form the starting point for this proposed retail experience.</p></div></section>
    <section id="business" className="sg-wrap sg-business"><Partners/></section>
    <GalleryBlock/><ContactBlock/>
  </>;
}
const chapters = [
  { name: "Motorists", icon: Fuel, title: "Know what to expect.", body: "A proposed location profile would show fuel grades, access and facilities before a motorist sets out.", anchor:"network", link:"Explore the station concept" },
  { name: "Fleet operators", icon: Truck, title: "Plan for the vehicle.", body: "Commercial drivers need to understand site access and the fuels under consideration for their route.", anchor:"services", link:"Review proposed services" },
  { name: "Business partners", icon: Handshake, title: "Assess the opportunity.", body: "A prospective dealer or landowner could use a future enquiries channel to understand the site review process.", anchor:"business", link:"Explore business enquiries" },
];
function Forward() {
  const [active, setActive] = useState(0);
  const chapter = chapters[active];
  return <>
    <section className="sg-forwardhero sg-wrap"><div className="sg-forwardheadline"><Label>Jandran · Pakistan</Label><h1>Room for the<br/><em>road ahead.</em></h1></div><div className="sg-forwardimage"><Photo n={3} eager/><span>Illustrative study</span></div><div className="sg-forwardintro"><p>Exploring the next steps for Jandran Petroleum Services in Pakistan.</p><a className="sg-btn" href="#journeys">Explore by audience</a></div></section>
    <section id="journeys" className="sg-wrap sg-journeys"><Label>Explore by audience</Label><h2>Who is the journey for?</h2><div className="sg-chapters"><div className="sg-chapterbuttons" role="group" aria-label="Choose an audience">{chapters.map(({name,icon:Icon},i)=><button key={name} type="button" aria-pressed={active===i} aria-controls="audience-detail" onClick={()=>setActive(i)}><Icon size={22}/>{name}</button>)}</div><div className="sg-chapter" id="audience-detail" aria-live="polite"><h3>{chapter.title}</h3><p>{chapter.body}</p><a className="sg-textlink" href={`#${chapter.anchor}`}>{chapter.link}</a></div></div></section>
    <section className="sg-wrap sg-forwardabout" id="about"><Label>About Jandran</Label><h2>A closer look at the company.</h2><p>Jandran Petroleum Services (Pvt) Ltd intends to operate in Pakistan. The proposed company profile brings together how a forecourt could work for motorists, commercial drivers and local partners.</p><Values/></section>
    <section className="sg-wrap sg-block" id="services"><Label>Products &amp; services</Label><h2>What is being explored?</h2><Proposals/></section>
    <section className="sg-wrap sg-networktiles"><article id="network"><MapPin size={30}/><Network/></article><article><Compass size={30}/><Label>Why Jandran?</Label><h2>One clear starting point.</h2><p>The proposed experience gives each visitor an entry point suited to their journey, from a quick personal stop to a potential dealership enquiry.</p></article></section>
    <div className="sg-wrap sg-block sg-disclosures"><h2>Site planning &amp; enquiries.</h2><details id="hse" open><summary><ShieldCheck/>Health, safety &amp; environment<ChevronDown/></summary><p>Draft planning priorities include safe circulation, legible signage and clearly marked pedestrian areas. Site-specific procedures require approval.</p></details><details id="business" open><summary><Handshake/>Business opportunities<ChevronDown/></summary><p>Prospective dealers and landowners can explore the proposed process for site enquiries. Commercial terms and eligibility remain subject to review.</p><a className="sg-textlink" href="#contact">View the enquiry form</a></details></div>
    <GalleryBlock/><ContactBlock/>
  </>;
}
export default function Singles({id}:{id:number}) {
  return <div className={`sg sg-${id}`} id="top"><a className="sg-skip" href="#sg-main">Skip to content</a><Nav id={id}/><main id="sg-main">{id===1?<Trust/>:id===2?<Premium/>:<Forward/>}</main><Footer id={id}/></div>;
}
