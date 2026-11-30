import { useMemo, useState } from "react";
import { Plus, Check, Trash2, Circle, ListTodo, CalendarDays } from "lucide-react";
import "./module-styles.css";

const seedTasks=[{id:1,title:"Review the project brief",done:true,category:"Planning"},{id:2,title:"Create the first interface draft",done:false,category:"Design"},{id:3,title:"Share progress with the group",done:false,category:"Teamwork"}];
export default function Tasks() {
  const [tasks,setTasks]=useState(seedTasks);const [value,setValue]=useState("");const [filter,setFilter]=useState("All");
  const visible=useMemo(()=>tasks.filter(t=>filter==="All"||(filter==="Open"?!t.done:t.done)),[tasks,filter]);
  const add=e=>{e.preventDefault();if(!value.trim())return;setTasks(s=>[{id:Date.now(),title:value.trim(),done:false,category:"New"},...s]);setValue("");};
  const completed=tasks.filter(t=>t.done).length;
  return <section className="module-page">
    <div className="module-intro"><span className="module-kicker">PERSONAL ORGANIZATION / 04</span><h1>Make progress <em>visible.</em></h1><p>A lightweight task board for keeping small commitments moving.</p></div>
    <div className="task-overview"><div><span className="overview-label">TASK OVERVIEW</span><h2>Your focus, <em>today.</em></h2><p>Keep the next step clear and manageable.</p></div><div className="task-stats"><div><strong>{tasks.length.toString().padStart(2,"0")}</strong><small>TOTAL TASKS</small></div><div><strong>{completed.toString().padStart(2,"0")}</strong><small>COMPLETED</small></div><div className="progress-stat"><strong>{tasks.length?Math.round(completed/tasks.length*100):0}%</strong><small>PROGRESS</small></div></div></div>
    <div className="task-board"><div className="task-board-head"><div><h3>Task list</h3><p><CalendarDays size={14}/> Your sample workspace</p></div><div className="task-filters">{["All","Open","Done"].map(f=><button key={f} className={filter===f?"selected":""} onClick={()=>setFilter(f)}>{f}</button>)}</div></div>
      <form className="task-add" onSubmit={add}><input value={value} onChange={e=>setValue(e.target.value)} placeholder="Add a task to your list..." aria-label="New task"/><button type="submit"><Plus size={17}/> Add task</button></form>
      <div className="task-list">{visible.map(task=><div className={`task-row ${task.done?"task-done":""}`} key={task.id}><button className="task-check" onClick={()=>setTasks(s=>s.map(t=>t.id===task.id?{...t,done:!t.done}:t))} aria-label={task.done?"Mark as open":"Mark as complete"}>{task.done?<Check size={14}/>:<Circle size={16}/>}</button><span className="task-title">{task.title}</span><span className="task-category">{task.category}</span><button className="task-delete" onClick={()=>setTasks(s=>s.filter(t=>t.id!==task.id))} aria-label="Delete task"><Trash2 size={15}/></button></div>)}
      {!visible.length&&<div className="task-empty"><ListTodo size={22}/><strong>Nothing to show here.</strong><span>Add a task or choose another filter.</span></div>}</div>
      <div className="task-board-foot">Changes stay in this page session only <span>DEMO TASK BOARD</span></div>
    </div>
  </section>;
}