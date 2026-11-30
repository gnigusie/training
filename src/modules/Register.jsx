import { useState } from "react";
import { ArrowRight, UserRound, Mail, LockKeyhole, Check } from "lucide-react";
import "./module-styles.css";

export default function Register() {
  const [form,setForm]=useState({name:"",email:"",password:""});
  const [done,setDone]=useState(false);
  const update=(key,value)=>setForm(current=>({...current,[key]:value}));
  return <section className="module-page">
    <div className="module-intro"><span className="module-kicker">GET STARTED / 02</span><h1>Create your <em>account.</em></h1><p>A simple registration experience with a clear, welcoming flow.</p></div>
    <div className="register-layout"><div className="register-aside"><span className="aside-label">A PLACE TO CONTRIBUTE</span><div className="register-big-number">02</div><h2>Make room<br/>for new <em>ideas.</em></h2><p>Every collaboration begins when someone takes the first step.</p></div>
      <div className="module-panel register-panel"><div className="panel-heading"><span className="panel-step">YOUR DETAILS</span><h2>Join the workspace</h2><p>Complete the fields to preview the registration flow.</p></div>
        {done?<div className="success-panel"><div className="success-icon"><Check size={22}/></div><h3>You're on the list.</h3><p>This is a UI demonstration. No account has been created or saved.</p><button className="text-button" onClick={()=>{setDone(false);setForm({name:"",email:"",password:""});}}>Create another account</button></div>:
        <form className="module-form" onSubmit={e=>{e.preventDefault();setDone(true);}}><label>Full name</label><div className="field-wrap"><UserRound size={17}/><input value={form.name} onChange={e=>update("name",e.target.value)} required placeholder="Your name"/></div><label>Email address</label><div className="field-wrap"><Mail size={17}/><input type="email" value={form.email} onChange={e=>update("email",e.target.value)} required placeholder="name@example.com"/></div><label>Password</label><div className="field-wrap"><LockKeyhole size={17}/><input type="password" minLength="8" value={form.password} onChange={e=>update("password",e.target.value)} required placeholder="At least 8 characters"/></div><button className="module-submit" type="submit">Create account <ArrowRight size={17}/></button><p className="form-disclaimer">By continuing, you agree to the workspace guidelines.</p></form>}
      </div>
    </div>
  </section>;
}