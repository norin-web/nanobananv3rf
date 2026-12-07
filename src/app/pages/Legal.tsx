import { legal } from '../content/legal';
export default function Legal({type}:{type:'privacy'|'terms'}) {
  const doc = legal[type];
  return <article className="legal-page wrap"><h1>{doc.title}</h1><div className="legal-body">{doc.blocks.map((block, i) => block.type === 'heading' ? <h2 key={i}>{block.text}</h2> : <p key={i}>{block.text}</p>)}</div></article>;
}
