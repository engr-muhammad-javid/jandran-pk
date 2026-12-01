import Image from 'next/image';
import Link from 'next/link';
import { Gallery, Contact, Directory } from '../components/Widgets';
import { companyPages, pageSlugs, type CompanySlug } from '../content/multiPages';
import './multis.css';

type NavLink = [slug: CompanySlug, label: string];
const titles: Record<number, string> = {4: 'Industrial Excellence', 5: 'Global Standard', 6: 'Connected Fuel Network'};
const navItems: Record<number, NavLink[]> = {
  4: [['about','Company'],['products-services','Operations'],['hse','HSE'],['opportunities','Partnerships']],
  5: [['about','Our story'],['values','Principles'],['products-services','Retail outlook'],['gallery','Perspectives']],
  6: [['fuel-stations','Stations'],['products-services','Fuel guide'],['about','Company'],['contact','Help']],
};
const linkTo = (id: number, slug = '') => '/concept-0' + id + (slug ? '/' + slug : '');
function Logo({id}:{id:number}) {
  return <Link className="mx-logo" href={linkTo(id)} aria-label="Jandran home"><Image src="/brand/logo.webp" width={144} height={78} alt="Jandran" /></Link>;
}
function Menu({id, slug}:{id:number, slug:string}) {
  return <details className="mx-menu"><summary><span className="mx-bars" aria-hidden="true" />Menu</summary>
    <nav aria-label="All pages"><Link href={linkTo(id)} aria-current={!slug ? 'page' : undefined}>Home</Link>
      {pageSlugs.map(s=><Link aria-current={slug===s?'page':undefined} key={s} href={linkTo(id,s)}>{companyPages[s].label}</Link>)}
      <Link href="/">Review all concepts</Link>
    </nav></details>;
}
function Header({id, slug}:{id:number, slug:string}) {
  const primary=<nav className="mx-primary" aria-label="Main navigation">{navItems[id].map(([s,label])=><Link key={s} href={linkTo(id,s)} aria-current={slug===s?'page':undefined}>{label}</Link>)}</nav>;
  return <header className="mx-header">
    {id===4 && <div className="mx-ribbon"><div className="mx-wrap"><span>Jandran Petroleum Services (Pvt) Ltd</span><span>Pakistan · Corporate preview</span></div></div>}
    <div className="mx-wrap mx-headrow">
    {id===5 && <Link className="mx-country" href="/">Design review</Link>}
    <Logo id={id}/>
    {id!==5 && primary}
    <div className="mx-headtools">{id===4 && <Link className="mx-contact" href={linkTo(id,'contact')}>Contact us</Link>}<Menu id={id} slug={slug}/></div>
    </div>
    {id===5 && <div className="mx-wrap mx-ednav">{primary}</div>}
  </header>;
}
function Footer({id}:{id:number}) {
  const groups = ['Company','Operations','Enquiries'] as const;
  return <footer className="mx-foot"><div className="mx-wrap">
    <div className="mx-footgrid"><div className="mx-footbrand"><Logo id={id}/><p>Jandran Petroleum Services (Pvt) Ltd<br/>Pakistan</p></div>
    {groups.map(g=><div className="mx-footlinks" key={g}><h2>{g}</h2>{pageSlugs.filter(s=>companyPages[s].group===g).map(s=><Link key={s} href={linkTo(id,s)}>{companyPages[s].label}</Link>)}</div>)}</div>
    <div className="mx-footline"><span>Design preview · Proposed content subject to approval</span><Link href="/">Review all designs</Link></div>
  </div></footer>;
}

const imageDescriptions: Record<number, string> = {
  1: 'Daytime view of a conceptual forecourt', 2: 'Fuel station canopy illuminated at dusk',
  3: 'Detail of a yellow canopy', 4: 'Steel pipe corridor between white storage tanks and yellow rails',
  5: 'Winding road through Pakistan’s Potohar hills in golden light',
  6: 'A motorist and an attendant beside a car at a fuel pump',
};
function Scene({n, hero=false, caption=true}:{n:number, hero?:boolean, caption?:boolean}) {
  return <figure className={'mx-scene' + (hero?' mx-heroscene':'')}>
    <picture><source media="(max-width:760px)" srcSet={'/images/scene-'+n+'-sm.webp'}/><img className="mx-scene-photo" src={'/images/scene-'+n+'.webp'} alt={imageDescriptions[n]} width={1440} height={960} loading={hero?'eager':'lazy'} fetchPriority={hero?'high':undefined} /></picture>
    {caption && <figcaption>Concept imagery</figcaption>}
  </figure>;
}
function Action({id,slug,children}:{id:number,slug:CompanySlug,children:React.ReactNode}) {
  return <Link className="mx-action" href={linkTo(id,slug)}>{children}</Link>;
}
function IndustrialHome() {
  return <>
    <section className="mx-indhero">
      <div className="mx-indherocopy"><p className="mx-kicker">Petroleum services / Pakistan</p><h1>Inside the<br/>forecourt.</h1><p>Explore Jandran’s proposed approach to retail fuels, site operations and commercial partnerships in Pakistan.</p><Action id={4} slug="products-services">Explore operations</Action></div>
      <Scene n={4} hero/>
    </section>
    <div className="mx-indindex"><div className="mx-wrap">{([['fuel-stations','Retail network'],['hse','HSE framework'],['opportunities','Business enquiries']] as NavLink[]).map(([s,t])=><Link key={s} href={linkTo(4,s)}>{t}</Link>)}</div></div>
    <section className="mx-wrap mx-indbody"><div><p className="mx-kicker">Company profile</p><h2>The business behind a fuel stop</h2><p>For a motorist, a stop begins with finding the right site. For an operator, it begins with access, site planning and people. Jandran’s corporate profile brings those perspectives together.</p><Action id={4} slug="about">Meet Jandran</Action></div><div className="mx-indrows">{([['values','Operating principles'],['products-services','Products and services'],['careers','People and roles']] as NavLink[]).map(([s,t])=><Link key={s} href={linkTo(4,s)}>{t}<span>{companyPages[s].group}</span></Link>)}</div></section>
  </>;
}
function EditorialHome() {
  return <div className="mx-wrap mx-editorialhome">
    <section className="mx-edlead"><div className="mx-edintro"><p className="mx-kicker">Jandran · Pakistan</p><h1>A view from <br/>the <em>forecourt.</em></h1><p>A corporate perspective on the people, places and decisions that shape a proposed fuel retail business in Pakistan.</p><Action id={5} slug="about">Read our story</Action></div><Scene n={5} hero/></section>
    <section className="mx-edcontents"><h2>Inside Jandran</h2><div>{([['values','A statement of intent','The principles proposed for Jandran’s approach to customers and partners.'],['hse','People on the forecourt','How site information, training and reporting fit into a proposed HSE framework.'],['gallery','A visual perspective','An illustrative study of canopy forms, fuel retail and the road.']] as [CompanySlug,string,string][]).map(([s,t,d])=><article key={s}><p className="mx-kicker">{companyPages[s].label}</p><h3><Link href={linkTo(5,s)}>{t}</Link></h3><p>{d}</p></article>)}</div></section>
  </div>;
}
function NetworkHome() {
  return <>
    <section className="mx-nethero mx-wrap"><div className="mx-nettop"><p className="mx-kicker"><span className="mx-location" aria-hidden="true"/>Station directory preview</p><h1>Your next<br/><em>fuel stop.</em></h1><p>Explore how drivers in Pakistan could find a stop by city, fuel and facilities. Try the directory with clearly labelled sample stations.</p><Action id={6} slug="fuel-stations">Find a station</Action></div><Scene n={6} hero/></section>
    <section className="mx-netshort mx-wrap"><h2>Plan your visit</h2><div>{([['fuel-stations','Explore the directory','Browse sample station listings and compare facilities.'],['products-services','Explore fuels','Read about proposed petrol and diesel listings.'],['contact','Ask a question','Try a private, browser-only enquiry.']] as [CompanySlug,string,string][]).map(([s,t,d])=><Link key={s} href={linkTo(6,s)}><strong>{t}</strong><span>{d}</span></Link>)}</div></section>
    <section className="mx-netabout"><div className="mx-wrap"><p className="mx-kicker">For business</p><h2>Have a location in mind?</h2><p>Discover what a future site or dealership proposal might include.</p><Action id={6} slug="opportunities">Explore opportunities</Action></div></section>
  </>;
}
function PageModule({slug}:{slug:CompanySlug}){
  if(slug==='contact') return <Contact/>;
  if(slug==='gallery') return <Gallery/>;
  if(slug==='fuel-stations') return <Directory/>;
  return null;
}
const related: Record<CompanySlug, CompanySlug> = {
  about:'values', values:'hse', 'products-services':'fuel-stations', 'fuel-stations':'products-services', hse:'contact',
  opportunities:'contact', gallery:'about', careers:'privacy', contact:'privacy', privacy:'contact',
};
function Interior({id,slug}:{id:number,slug:CompanySlug}) {
  const page=companyPages[slug];
  const target=related[slug];
  const hasModule=['fuel-stations','gallery','contact'].includes(slug);
  return <div className="mx-inner mx-wrap"><nav className="mx-crumb" aria-label="Breadcrumb"><Link href={linkTo(id)}>Home</Link><span aria-hidden="true">/</span><span aria-current="page">{page.label}</span></nav>
    <div className="mx-innerhead"><div><p className="mx-kicker">{page.group}</p><h1>{page.heading}</h1><p>{page.intro}</p></div>
    {id===5 && !hasModule && <Scene n={slug==='hse'?2:5}/>}</div>
    <div className="mx-innergrid">
    {id===4 && <aside className="mx-sidenav"><h2>Explore {page.group.toLowerCase()}</h2><nav aria-label="Related section pages">{pageSlugs.filter(s=>companyPages[s].group===page.group).map(s=><Link key={s} aria-current={slug===s?'page':undefined} href={linkTo(id,s)}>{companyPages[s].label}</Link>)}</nav></aside>}
    <div className="mx-pagecontent">
      {hasModule && <div className="mx-widget"><PageModule slug={slug}/></div>}
      {page.sections.length>0 && <div className="mx-sections">{page.sections.map(([h,b])=><section key={h}><h2>{h}</h2><p>{b}</p></section>)}</div>}
      <div className="mx-more"><span>Continue exploring</span><Action id={id} slug={target}>{companyPages[target].label}</Action></div>
    </div></div></div>;
}
export default function Multis({id,slug}:{id:number,slug:string}) {
  const names:Record<number,string>={4:'industrial',5:'editorial',6:'network'};
  return <div className={'mx mx-'+names[id]} data-concept={titles[id]}>
    <a className="mx-skip" href="#mx-main">Skip to content</a>
    <Header id={id} slug={slug}/>
    <main id="mx-main">{slug && Object.prototype.hasOwnProperty.call(companyPages,slug)? <Interior id={id} slug={slug as CompanySlug}/>:id===4?<IndustrialHome/>:id===5?<EditorialHome/>:<NetworkHome/>}</main>
    <Footer id={id}/>
  </div>;
}
