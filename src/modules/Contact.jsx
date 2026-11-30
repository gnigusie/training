import { useState } from "react";
import { ArrowUpRight, Mail, MapPin, Send, CheckCircle2 } from "lucide-react";
import "./module-styles.css";

export default function Contact() {
  const [form,setForm]=useState({name:"",email:"",subject:"",message:""});
  const [sent,setSent]=useState(false);
  const update=(key,value)=>setForm(s=>({...s,[key]:value}));
  return <section className="module-page">
    <div className="module-intro"><span className="module-kicker">LET'S TALK / 03</span><h1>Start a <em>conversation.</em></h1><p>Questions, ideas or feedback? We'd be glad to hear from you.</p></div>
    <div className="contact-layout"><aside className="contact-aside"><span className="aside-label">GET IN TOUCH</span><h2>Good things<br/>start with a <em>hello.</em></h2><p>Use the form to share a question or leave a note for the project team.</p><div className="contact-detail"><span><Mail size={17}/></span><div><small>EMAIL</small><strong>hello@collabspace.example</strong></div><ArrowUpRight size={15}/></div><div className="contact-detail"><span><MapPin size={17}/></span><div><small>LOCATION</small><strong>Student project workspace</strong></div></div></aside>
      <div className="module-panel contact-panel">{sent?<div className="success-panel"><div className="success-icon"><CheckCircle2 size={22}/></div><h3>Message prepared.</h3><p>Your form interaction was successful. A backend service is needed to deliver messages.</p><button className="text-button" onClick={()=>{setSent(false);setForm({name:"",email:"",subject:"",message:""});}}>Send another message</button></div>:
      <form className="module-form" onSubmit={e=>{e.preventDefault();setSent(true);}}><div className="form-two-col"><div><label>Your name</label><input className="plain-input" value={form.name} onChange={e=>update("name",e.target.value)} required placeholder="Name"/></div><div><label>Email address</label><input className="plain-input" type="email" value={form.email} onChange={e=>update("email",e.target.value)} required placeholder="Email"/></div></div><label>Subject</label><input className="plain-input" value={form.subject} onChange={e=>update("subject",e.target.value)} required placeholder="What would you like to discuss?"/><label>Message</label><textarea className="plain-input message-input" value={form.message} onChange={e=>update("message",e.target.value)} required minLength="10" placeholder="Write your message here..."/><button className="module-submit" type="submit">Send message <Send size={16}/></button></form>}</div>
    </div>
  </section>;
}