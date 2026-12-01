'use client';
import {useState} from 'react';
import {conceptPath,designs} from '../content/designs';
import './showcase.css';
const filters=['All concepts','Single-page websites','Multi-page websites'];
const type=(i:number)=>i<3?'Single-page':'Multi-page';
export default function Showcase(){
  const [filter,setFilter]=useState(0);
  const [format,setFormat]=useState<'desktop'|'mobile'>('desktop');
  const [failed,setFailed]=useState<Record<string,boolean>>({});
  const [active,setActive]=useState(0);
  const selected=designs[active];
  const screenshot='/previews/'+format+'-'+(active+1)+'.webp';
  return <div className="jp"><a className="jp-skip" href="#designs">Skip to concepts</a>
    <header className="jp-head"><a href="/" aria-label="Jandran showcase home"><img src="/brand/logo.webp" width="118" height="64" alt="Jandran"/></a><nav aria-label="Management showcase"><a href="#designs">Concept library</a><a href="#compare">Compare designs</a></nav></header>
    <main><section className="jp-hero"><div><p className="jp-eyebrow">Jandran Petroleum Services (Pvt) Ltd</p><h1>Website design<br/><em>concepts.</em></h1><p>Six directions for Jandran’s corporate website in Pakistan. Explore each working design and compare the experience on desktop and mobile.</p><a className="jp-solid" href="#designs">Explore the concepts</a></div>
    <figure><img src="/images/scene-1.webp" srcSet="/images/scene-1-sm.webp 720w, /images/scene-1.webp 1440w" sizes="(max-width:760px) 100vw, 52vw" fetchPriority="high" width={1440} height={960} alt="Illustrative fuel station forecourt"/><figcaption>Conceptual forecourt study</figcaption></figure></section>
    <section className="jp-lib" id="designs"><div className="jp-title"><h2>Concept library</h2><div className="jp-tabs" role="group" aria-label="Filter concepts">{filters.map((t,i)=><button type="button" aria-pressed={filter===i} key={t} onClick={()=>setFilter(i)}>{t}</button>)}</div></div>
    <div className="jp-cards">{designs.map((d,i)=>(!filter||(filter===1)===(i<3))&&<article key={d.name}><a className="jp-cover" href={conceptPath(i+1)} aria-label={'Open '+d.name}><img src={failed['card'+i]?'/images/scene-'+(i+1)+'-sm.webp':'/previews/desktop-'+(i+1)+'.webp'} onError={()=>setFailed(s=>({...s,['card'+i]:true}))} width="720" height="420" loading="lazy" alt={failed['card'+i]?d.name+' illustrative scene':d.name+' desktop screenshot'}/></a>
    <div className="jp-cardbody"><div className="jp-meta">{type(i)} website <span className="jp-palette" role="img" aria-label={'Palette '+d.colours.join(', ')}>{d.colours.map(c=><i key={c} style={{background:c}}/>)}</span></div><h3>{d.name}</h3><p>{d.summary}</p><a href={conceptPath(i+1)}>Open website<span className="jp-sr"> — {d.name}</span></a><button type="button" onClick={()=>{setActive(i);document.getElementById('inspect')?.scrollIntoView()}}>Preview</button></div></article>)}</div></section>
    <section id="inspect" className="jp-inspect"><div><h2>Design preview</h2><label>Concept <select value={active} onChange={e=>setActive(Number(e.target.value))}>{designs.map((d,i)=><option key={d.name} value={i}>{d.name}</option>)}</select></label><div className="jp-tabs">{(['desktop','mobile'] as const).map(t=><button key={t} aria-pressed={format===t} onClick={()=>setFormat(t)}>{t==='desktop'?'Desktop':'Mobile'}</button>)}</div><p>{selected.feature}</p><a href={conceptPath(active+1)}>Open {selected.name}</a></div><div className={'jp-screen '+format}>{failed[screenshot]?<iframe title={selected.name+' '+format+' preview'} src={conceptPath(active+1)} loading="lazy"/>:<img src={screenshot} onError={()=>setFailed(s=>({...s,[screenshot]:true}))} alt={selected.name+' '+format+' screenshot'} loading="lazy"/>}</div></section>
    <section className="jp-compare" id="compare"><h2>Compare designs</h2><div><table><caption className="jp-sr">Structure, audience and primary feature of each concept</caption><thead><tr>{['Concept','Structure','Best suited to','Design focus'].map(s=><th key={s} scope="col">{s}</th>)}</tr></thead><tbody>{designs.map((d,i)=><tr key={d.name}><th scope="row"><a href={conceptPath(i+1)}>{d.name}</a></th><td>{type(i)}</td><td>{d.audience}</td><td>{d.feature}</td></tr>)}</tbody></table></div></section></main><footer>Jandran Petroleum Services (Pvt) Ltd <span>Management design review</span></footer></div>;
}
