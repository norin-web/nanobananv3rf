import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { legal } from '../content/legal';
export default function Legal({type}:{type:'privacy'|'terms'}){const title=type==='privacy'?'Privacy Policy':'Terms of Use';return <article className="legal-page wrap"><h1>{title}</h1>{legal[type]?<div className="legal-body">{legal[type]!.split('\n\n').map((p,i)=><p key={i}>{p}</p>)}</div>:<div className="legal-unavailable"><h2>This document is not published yet.</h2><p>The publisher’s {title.toLowerCase()} will be added before the website is released.</p><p>This page currently contains no legal terms or privacy promises.</p><Link className="text-link" to="/">Back to Nano Banana<ArrowUpRight size={18}/></Link></div>}</article>}
