import { useMemo, useState } from "react";
import { Search, ArrowUpRight, BookOpen, FileText, Compass, Code2 } from "lucide-react";
import "./module-styles.css";

const entries=[
 {title:"Project overview",type:"Guide",category:"Getting started",desc:"Understand the purpose, scope and expected outcome of the collaboration project.",read:"4 min read",icon:Compass},
 {title:"Git collaboration workflow",type:"Reference",category:"Development",desc:"A practical overview of branches, commits, pull requests and code review.",read:"6 min read",icon:Code2},
 {title:"Contribution guidelines",type:"Guide",category:"Getting started",desc:"Keep changes focused, communicate clearly and make your work easy to review.",read:"3 min read",icon:FileText},
 {title:"Working with modules",type:"Reference",category:"Development",desc:"Learn how independent module files are prepared and integrated into the application.",read:"5 min read",icon:BookOpen},
 {title:"Review checklist",type:"Checklist",category:"Development",desc:"A concise checklist for checking functionality, readability and consistency before merging.",read:"2 min read",icon:FileText}
];
export default function Contents(){
 const [query,setQuery]=useState("");const [category,setCategory]=useState("All");
 const filtered=useMemo(()=>entries.filter(e=>(category==="All"||e.category===category)&&`${e.title} ${e.desc} ${e.type}`.toLowerCase().includes(query.toLowerCase())),[query,category]);
 return <section className="module-page"><div className="module-intro"><span className="module-kicker">KNOWLEDGE LIBRARY / 05</span><h1>Find your <em>way forward.</em></h1><p>A curated collection of useful project information and working references.</p></div>
  <div className="contents-banner"><div className="contents-banner-icon"><BookOpen size={24}/></div><div><span>THE PROJECT LIBRARY</span><h2>Useful knowledge, <em>within reach.</em></h2><p>Browse practical guides and references for your next contribution.</p></div><div className="contents-total"><strong>{entries.length.toString().padStart(2,"0")}</strong><small>RESOURCES</small></div></div>
  <div className="contents-toolbar"><div className="search-box"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search resources..." /></div><div className="content-filters">{["All","Getting started","Development"].map(c=><button key={c} className={category===c?"selected":""} onClick={()=>setCategory(c)}>{c}</button>)}</div></div>
  <div className="resource-list">{filtered.map((entry,i)=>{const Icon=entry.icon;return <article className="resource-row" key={entry.title}><div className="resource-number">{String(i+1).padStart(2,"0")}</div><div className="resource-icon"><Icon size={19}/></div><div className="resource-copy"><div className="resource-meta"><span>{entry.category}</span><i/> <span>{entry.type}</span></div><h3>{entry.title}</h3><p>{entry.desc}</p></div><span className="resource-read">{entry.read}</span><button className="resource-open" aria-label={`Open ${entry.title}`} onClick={()=>alert(`${entry.title}\\n\\n${entry.desc}\\n\\nThis is sample content for the UI demonstration.`)}><ArrowUpRight size={18}/></button></article>})}
  {!filtered.length&&<div className="resource-empty">No resources match your search.</div>}</div>
 </section>;
}