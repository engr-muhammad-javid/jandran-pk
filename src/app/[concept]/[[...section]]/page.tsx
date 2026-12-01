import {notFound} from 'next/navigation';
import type {Metadata} from 'next';
import Singles from '../../../concepts/Singles';
import Multis from '../../../concepts/Multis';
import {designs,pages,conceptPath} from '../../../content/designs';
type Params={concept:string,section?:string[]};
export const dynamicParams=false;
export function generateStaticParams(){return designs.flatMap((_,i)=>{const concept=conceptPath(i+1).slice(1);return (i<3?['']:['',...Object.keys(pages)]).map(slug=>({concept,section:slug?[slug]:[]}));});}
function route({concept,section=[]}:Params){const id=Number(concept.slice(-2)),slug=section[0]||'';if(!designs[id-1]||concept!==conceptPath(id).slice(1)||section.length>1||(slug&&(id<4||!Object.hasOwn(pages,slug))))notFound();return {id,slug};}
export async function generateMetadata({params}:{params:Promise<Params>}):Promise<Metadata>{const {id,slug}=route(await params);const design=designs[id-1];const name=pages[slug as keyof typeof pages];const title=[name,design.name,'Jandran Petroleum'].filter(Boolean).join(' | ');const description=slug?`${name} in the ${design.name} design preview for Jandran Petroleum Services in Pakistan.`:design.summary;return {title,description,openGraph:{title,description,type:'website'}};}
export default async function Concept({params}:{params:Promise<Params>}){const {id,slug}=route(await params);return id<4?<Singles id={id}/>:<Multis id={id} slug={slug}/>;}
