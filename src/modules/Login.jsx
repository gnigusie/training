import { useState } from "react";
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import "./module-styles.css";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("alex@example.com");
  const [password, setPassword] = useState("welcome123");
  const [message, setMessage] = useState("");
  const submit = (event) => { event.preventDefault(); setMessage("Demo sign-in submitted. Connect an authentication service to enable real accounts."); };
  return <section className="module-page login-page">
    <div className="module-intro"><span className="module-kicker">ACCOUNT ACCESS / 01</span><h1>Welcome <em>back.</em></h1><p>Sign in to continue to your workspace.</p></div>
    <div className="login-layout">
      <div className="login-card"><div className="form-heading"><div className="form-symbol"><LockKeyhole size={20}/></div><div><h2>Sign in</h2><p>Enter your details below.</p></div></div>
        <form onSubmit={submit} className="module-form"><label>Email address</label><div className="field-wrap"><Mail size={17}/><input type="email" value={email} onChange={e=>setEmail(e.target.value)} required placeholder="you@example.com"/></div><label>Password</label><div className="field-wrap"><LockKeyhole size={17}/><input type={showPassword?"text":"password"} value={password} onChange={e=>setPassword(e.target.value)} required/><button type="button" className="field-action" onClick={()=>setShowPassword(!showPassword)} aria-label="Toggle password visibility">{showPassword?<EyeOff size={17}/>:<Eye size={17}/>}</button></div><button className="module-submit" type="submit">Sign in <ArrowRight size={17}/></button>{message&&<p className="module-feedback">{message}</p>}</form>
        <div className="form-footnote">DEMO INTERFACE <span>•</span> NO ACCOUNT DATA IS STORED</div>
      </div>
      <aside className="login-aside"><div className="aside-orbit"/><span className="aside-label">YOUR SPACE, YOUR PACE</span><h3>Good to see<br/>you <em>again.</em></h3><p>A focused space for the work you're building with others.</p><div className="aside-line"/></aside>
    </div>
  </section>;
}