import { useEffect,useRef,useState } from 'react';
import { Link,NavLink,Outlet,useLocation } from 'react-router-dom';
import { ArrowUp,Menu,X } from 'lucide-react';
import { nav,site } from './content/site';
import { img } from './utils/img';
import { StoreAction } from './components/Shared';
export default function Root(){const location=useLocation();const[open,setOpen]=useState(false);const menuButton=useRef<HTMLButtonElement>(null);useEffect(()=>{window.scrollTo({top:0,behavior:'instant'});setOpen(false);const path=location.pathname.replace(/\/+$/,'')||'/';const title=nav.find(n=>n[1]===path)?.[0]??(path==='/privacy'?'Privacy Policy':path==='/terms'?'Terms of Use':'Nano Banana');document.title=path==='/'?'Nano Banana : Images and video for iPhone':`${title} : Nano Banana`},[location.pathname]);useEffect(()=>{
 document.documentElement.classList.toggle('menu-open',open);
 const background=[document.querySelector('main'),document.querySelector('footer')];
 background.forEach(el=>{if(el)el.inert=open});
 const desktop=window.matchMedia('(min-width: 901px)');
 const resize=()=>{if(desktop.matches)setOpen(false)};
 const keys=(e:KeyboardEvent)=>{
  if(e.key==='Escape'){setOpen(false);menuButton.current?.focus();return}
  if(e.key!=='Tab')return;
  const controls=Array.from(document.querySelectorAll<HTMLElement>('.site-header a,.site-header button')).filter(el=>el.offsetParent!==null);
  const first=controls[0],last=controls[controls.length-1];
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus()}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus()}
 };
 if(open){resize();desktop.addEventListener('change',resize);document.addEventListener('keydown',keys);document.querySelector<HTMLAnchorElement>('#mobile-navigation a')?.focus()}
 return()=>{document.documentElement.classList.remove('menu-open');background.forEach(el=>{if(el)el.inert=false});desktop.removeEventListener('change',resize);document.removeEventListener('keydown',keys)}
},[open]);return <><a className="skip-link" href="#main">Skip to content</a><header className="site-header"><div className="header-inner"><Link className="brand" to="/" aria-label="Nano Banana home"><img src={img('/images/app-icon.webp')} width="42" height="42" alt=""/><span>{site.brand}</span></Link><nav className="desktop-nav" aria-label="Main navigation">{nav.map(([title,to])=><NavLink key={to} to={to} end={to==='/'}>{title}</NavLink>)}</nav><div className="header-action"><StoreAction/></div><button ref={menuButton} className="icon-button menu-button" aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open} aria-controls="mobile-navigation" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div>{open&&<nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation" onClick={e=>{if((e.target as HTMLElement).closest('a'))setOpen(false)}}>{nav.map(([title,to])=><NavLink key={to} to={to} end={to==='/'} onClick={()=>setOpen(false)}>{title}</NavLink>)}<StoreAction/></nav>}</header><main id="main"><Outlet/></main><footer className="site-footer wrap"><div className="footer-top"><Link className="brand" to="/"><img src={img('/images/app-icon.webp')} width="44" height="44" alt=""/><span>{site.brand}</span></Link><p>Bring your next idea<br/>into the picture.</p></div><div className="footer-bottom"><nav aria-label="Footer navigation">{nav.slice(1).map(([title,to])=><Link key={to} to={to}>{title}</Link>)}<Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link></nav><button className="back-top" onClick={()=>window.scrollTo({top:0,behavior:'instant'})}>Back to top<ArrowUp size={18} aria-hidden="true"/></button></div><div className="footer-note"><span>{site.operator?`© ${site.year} ${site.operator}`:'Images and video for iPhone'}</span>{site.email&&<a href={`mailto:${site.email}`}>{site.email}</a>}</div></footer></>}
