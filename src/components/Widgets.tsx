'use client';

import { useId, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { stations } from '../data/stations';
import { scenes } from '../content/scenes';
import './widgets.css';

export function Gallery() {
  const [active, setActive] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const returnFocus = useRef<HTMLButtonElement | null>(null);
  const caption = useId();
  const scene = scenes[active];

  function open(index: number, button: HTMLButtonElement) {
    setActive(index);
    returnFocus.current = button;
    dialog.current?.showModal();
  }

  function change(offset: number) {
    setActive(index => (index + offset + scenes.length) % scenes.length);
  }

  function keys(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      change(event.key === 'ArrowLeft' ? -1 : 1);
    }
  }

  return <div className="jw-gallery">
    <p className="jw-note">Illustrative imagery for design review. The scenes depict concepts for future development.</p>
    <div className="jw-gallery-grid">
      {scenes.map((item, index) => <button type="button" key={item.src} className="jw-tile" onClick={event => open(index, event.currentTarget)} aria-label={`Enlarge ${item.title}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.src.replace('.webp', '-sm.webp')} srcSet={`${item.src.replace('.webp', '-sm.webp')} 720w, ${item.src} 1440w`} sizes="(max-width: 650px) 50vw, 33vw" width={720} height={405} loading="lazy" alt={item.alt} />
        <span>{item.title}</span>
      </button>)}
    </div>
    <dialog ref={dialog} className="jw-lightbox" aria-label="Illustrative image viewer" aria-describedby={caption} onKeyDown={keys} onClose={() => returnFocus.current?.focus()}>
      <div className="jw-viewer-top"><span>Illustrative gallery</span><button type="button" onClick={() => dialog.current?.close()}>Close</button></div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={scene.src} alt={scene.alt} loading="lazy" width={1080} height={720} />
      <div className="jw-viewer-bottom"><div aria-live="polite" id={caption}><strong>{scene.title}</strong><small>Image {active + 1} of {scenes.length}</small></div>
        <div className="jw-viewer-actions"><button type="button" onClick={() => change(-1)}>Previous</button><button type="button" onClick={() => change(1)}>Next</button></div>
      </div>
    </dialog>
  </div>;
}

type ContactKey = 'name' | 'email' | 'message';
const fields: ContactKey[] = ['name', 'email', 'message'];
const contactLabels = { name: 'Your name', email: 'Email address', message: 'Your enquiry' };

export function Contact() {
  const prefix = useId();
  const [errors, setErrors] = useState<Partial<Record<ContactKey, string>>>({});
  const [success, setSuccess] = useState(false);
  const [values, setValues] = useState({ name: '', email: '', message: '' });

  function change(key: ContactKey, value: string) {
    setValues(previous => ({ ...previous, [key]: value }));
    setErrors(previous => ({ ...previous, [key]: undefined }));
    setSuccess(false);
  }

  function check(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const problems: Partial<Record<ContactKey, string>> = {};
    if (!values.name.trim()) problems.name = 'Enter a sample name.';
    const emailInput = event.currentTarget.querySelector<HTMLInputElement>('[type=email]');
    if (!values.email.trim() || emailInput?.validity.typeMismatch) problems.email = 'Enter a valid sample email address.';
    if (!values.message.trim()) problems.message = 'Write a short sample enquiry.';
    setErrors(problems);
    const first = fields.find(key => problems[key]);
    setSuccess(!first);
    if (first) document.getElementById(`${prefix}-${first}`)?.focus();
  }

  return <form className="jw-contact" noValidate method="dialog" onSubmit={check} autoComplete="off">
    <p className="jw-note">Use sample details to try this form. It checks the fields in your browser and sends no message.</p>
    <div className="jw-form-grid">{fields.map(key => {
      const id = `${prefix}-${key}`;
      const common = { id, required: true, value: values[key], 'aria-invalid': !!errors[key], 'aria-describedby': errors[key] ? id + '-error' : undefined };
      return <div className={'jw-field jw-' + key} key={key}>
        <label htmlFor={id}>{contactLabels[key]}</label>
        {key === 'message' ? <textarea {...common} rows={4} maxLength={3000} onChange={event => change(key, event.target.value)} /> : <input {...common} type={key === 'email' ? 'email' : 'text'} maxLength={key === 'email' ? 254 : 100} onChange={event => change(key, event.target.value)} />}
        {errors[key] && <span className="jw-error" id={id + '-error'}>{errors[key]}</span>}
      </div>;
    })}</div>
    <button type="submit" className="jw-primary">Check enquiry</button>
    <p className="jw-status" role="status">{success ? 'Your sample enquiry passed validation. No message was sent.' : ''}</p>
  </form>;
}

const provinces = Array.from(new Set(stations.map(station => station.province))).sort();
const fuels = Array.from(new Set(stations.flatMap(station => station.availableFuels))).sort();

export function Directory() {
  const [search, setSearch] = useState('');
  const [province, setProvince] = useState('');
  const [fuel, setFuel] = useState('');
  const prefix = useId();
  const query = search.toLowerCase().trim();
  const matches = stations.filter(station => (!province || station.province === province) && (!fuel || station.availableFuels.includes(fuel)) &&
    [station.stationName, station.city, station.district, station.province, ...station.facilities].some(value => value.toLowerCase().includes(query)));

  function reset() { setSearch(''); setProvince(''); setFuel(''); }

  return <div className="jw-directory">
    <p className="jw-note">Sample directory. Place names and example facilities demonstrate the filters. Operating locations have yet to be confirmed.</p>
    <div className="jw-filters">
      <div className="jw-field"><label htmlFor={prefix + '-search'}>Search stations</label><input id={prefix + '-search'} type="search" placeholder="City, name or facility" value={search} onChange={event => setSearch(event.target.value)} /></div>
      <div className="jw-field"><label htmlFor={prefix + '-province'}>Province</label><select id={prefix + '-province'} value={province} onChange={event => setProvince(event.target.value)}><option value="">All provinces</option>{provinces.map(item => <option key={item}>{item}</option>)}</select></div>
      <div className="jw-field"><label htmlFor={prefix + '-fuel'}>Fuel type</label><select id={prefix + '-fuel'} value={fuel} onChange={event => setFuel(event.target.value)}><option value="">All fuels</option>{fuels.map(item => <option key={item}>{item}</option>)}</select></div>
    </div>
    <div className="jw-directory-summary"><span role="status">{matches.length} sample {matches.length === 1 ? 'station' : 'stations'}</span><button type="button" onClick={reset} disabled={!search && !province && !fuel}>Clear filters</button></div>
    <div className="jw-results">{matches.map(station => <article key={station.id} className="jw-station">
      <span className="jw-sample">Sample station</span><h3>{station.stationName}</h3><p>{station.city}, {station.province}</p>
      <dl><div><dt>Example fuels</dt><dd>{station.availableFuels.join(' · ')}</dd></div><div><dt>Example facilities</dt><dd>{station.facilities.join(' · ')}</dd></div></dl>
    </article>)}</div>
    {matches.length === 0 && <p className="jw-empty">No samples match this combination. Try a different city or clear the filters.</p>}
  </div>;
}
