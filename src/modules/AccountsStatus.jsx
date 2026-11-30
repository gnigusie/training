import { useMemo, useState } from "react";
import { Search, ArrowUpRight, MoreHorizontal, Users, UserCheck, UserMinus, Clock3 } from "lucide-react";
import "./module-styles.css";

const accounts=[
 {name:"Maya Chen",email:"maya.chen@example.com",role:"Project lead",status:"Active",joined:"12 Nov 2026",initials:"MC",tone:"lavender"},
 {name:"Daniel Okafor",email:"daniel.okafor@example.com",role:"Contributor",status:"Active",joined:"14 Nov 2026",initials:"DO",tone:"peach"},
 {name:"Sara Ahmed",email:"sara.ahmed@example.com",role:"Contributor",status:"Pending",joined:"18 Nov 2026",initials:"SA",tone:"mint"},
 {name:"Noah Williams",email:"noah.w@example.com",role:"Reviewer",status:"Active",joined:"20 Nov 2026",initials:"NW",tone:"blue"},
 {name:"Lina Bekele",email:"lina.bekele@example.com",role:"Contributor",status:"Inactive",joined:"03 Oct 2026",initials:"LB",tone:"rose"},
 {name:"Ethan Park",email:"ethan.park@example.com",role:"Contributor",status:"Pending",joined:"22 Nov 2026",initials:"EP",tone:"sand"}
];
export default function AccountsStatus(){
 const [query,setQuery]=useState("");const [filter,setFilter]=useState("All");
 const filtered=useMemo(()=>accounts.filter(a=>(filter==="All"||a.status===filter)&&`${a.name} ${a.email} ${a.role}`.toLowerCase().includes(query.toLowerCase())),[filter,query]);
 const count=status=>accounts.filter(a=>a.status===status).length;
 return <section className="module-page"><div className="module-intro"><span className="module-kicker">OVERVIEW / 06</span><h1>People & <em>account status.</em></h1><p>A clear snapshot of sample accounts and their current workspace status.</p></div>
  <div className="account-summary"><div className="account-summary-copy"><span className="aside-label">ACCOUNT DIRECTORY</span><h2>Workspace <em>at a glance.</em></h2><p>Illustrative account information for interface demonstration.</p></div><div className="summary-stats"><div><span className="summary-icon purple"><Users size={17}/></span><strong>{accounts.length.toString().padStart(2,"0")}</strong><small>TOTAL ACCOUNTS</small></div><div><span className="summary-icon green"><UserCheck size={17}/></span><strong>{count("Active").toString().padStart(2,"0")}</strong><small>ACTIVE</small></div><div><span className="summary-icon amber"><Clock3 size={17}/></span><strong>{count("Pending").toString().padStart(2,"0")}</strong><small>PENDING</small></div><div><span className="summary-icon gray"><UserMinus size={17}/></span><strong>{count("Inactive").toString().padStart(2,"0")}</strong><small>INACTIVE</small></div></div></div>
  <div className="accounts-panel"><div className="accounts-toolbar"><div><h3>All accounts</h3><p>Sample directory · Updated 27 Nov 2026</p></div><div className="accounts-controls"><div className="search-box compact"><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search accounts"/></div><select value={filter} onChange={e=>setFilter(e.target.value)} aria-label="Filter by status"><option>All</option><option>Active</option><option>Pending</option><option>Inactive</option></select></div></div>
   <div className="account-table-wrap"><table className="account-table"><thead><tr><th>ACCOUNT</th><th>ROLE</th><th>STATUS</th><th>JOINED</th><th></th></tr></thead><tbody>{filtered.map(a=><tr key={a.email}><td><div className="account-person"><span className={`person-avatar ${a.tone}`}>{a.initials}</span><span><strong>{a.name}</strong><small>{a.email}</small></span></div></td><td className="role-cell">{a.role}</td><td><span className={`status-pill ${a.status.toLowerCase()}`}><i/>{a.status}</span></td><td className="joined-cell">{a.joined}</td><td><button className="row-more" aria-label={`More information for ${a.name}`} onClick={()=>alert(`${a.name}\\n${a.email}\\n${a.role}\\nStatus: ${a.status}`)}><MoreHorizontal size={18}/></button></td></tr>)}</tbody></table>{!filtered.length&&<div className="resource-empty">No accounts match your search.</div>}</div>
   <div className="accounts-foot">STATIC SAMPLE DATA <span>NO REAL USER INFORMATION</span></div>
  </div>
 </section>;
}