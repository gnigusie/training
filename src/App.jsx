
import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  CheckSquare,
  ChevronRight,
  Contact,
  FileText,
  LayoutGrid,
  LogIn,
  Menu,
  Users,
  X,
} from "lucide-react";

// import Login from "./modules/G4-Login.jsx";
// import Register from "./modules/G5-Register.jsx";
// import ContactModule from "./modules/G2-Contact.jsx";
// import Tasks from "./modules/G6-Tasks.jsx";
// import Contents from "./modules/G3-Contents.jsx";
// import AccountsStatus from "./modules/G1-AccountsStatus.jsx";

const moduleRegistry = [
  // { id: "login", label: "Login", description: "A clean sign-in experience", icon: LogIn, component: Login, accent: "violet" },
  // { id: "register", label: "Register", description: "A guided account creation flow", icon: Users, component: Register, accent: "blue" },
  // { id: "contact", label: "Contact", description: "A simple way to reach the team", icon: Contact, component: ContactModule, accent: "orange" },
  // { id: "tasks", label: "Tasks", description: "Organize work and track progress", icon: CheckSquare, component: Tasks, accent: "green" },
  // { id: "contents", label: "Contents", description: "Browse useful project information", icon: BookOpen, component: Contents, accent: "pink" },
  // { id: "accounts", label: "Accounts Status", description: "A snapshot of sample account activity", icon: FileText, component: AccountsStatus, accent: "cyan" },
];

const principles = [
  {
    number: "01",
    title: "Build in small steps",
    text: "Keep each contribution focused, understandable and easy to review.",
  },
  {
    number: "02",
    title: "Work in the open",
    text: "Use branches, commits and pull requests to make progress visible.",
  },
  {
    number: "03",
    title: "Learn together",
    text: "Share feedback, improve the work and celebrate what the team ships.",
  },
];

function Brand() {
  return (
    <div className="brand">
      <span>collabspace</span>
    </div>
  );
}

function App() {
  const [activeId, setActiveId] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeModule = useMemo(
    () => moduleRegistry.find((item) => item.id === activeId),
    [activeId]
  );

  const ActiveComponent = activeModule?.component;

  const navigate = (id) => {
    setActiveId(id);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-top">
          <Brand />
          <button
            className="icon-button mobile-close"
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
          >
            <X size={19} />
          </button>
        </div>

        <div className="workspace-label">WORKSPACE</div>

        <nav className="primary-nav" aria-label="Main navigation">
          <button
            className={`nav-item ${activeId === "home" ? "active" : ""}`}
            onClick={() => navigate("home")}
          >
            <LayoutGrid size={18} />
            <span>Home</span>
          </button>

          {moduleRegistry.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                className={`nav-item ${activeId === item.id ? "active" : ""}`}
                onClick={() => navigate(item.id)}
              >
                <Icon size={18} />
                <span>{item.label}</span>
                <ChevronRight className="nav-chevron" size={15} />
              </button>
            );
          })}
        </nav>
      </aside>

      {mobileOpen && (
        <button
          className="mobile-scrim"
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <main className="main-area">
        <header className="topbar">
          <button
            className="icon-button mobile-menu"
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
          >
            <Menu size={20} />
          </button>

          <div className="breadcrumb">
            <span>Workspace</span>
            <ChevronRight size={14} />
            <strong>{activeModule?.label || "Home"}</strong>
          </div>
        </header>

        {ActiveComponent ? (
          <div className="module-stage">
            <ActiveComponent />
          </div>
        ) : (
          <div className="home-page">
            <section className="hero-panel">
              <div className="hero-copy">
                <h1>
                  <span>Develop Together</span>
                </h1>

                <p className="hero-description">
                  A shared space for learning, building ideas and creating
                  meaningful projects together.
                </p>

                <button
                  className="primary-button"
                  onClick={() =>
                    document
                      .getElementById("how-we-work")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  Explore the workspace <ArrowUpRight size={17} />
                </button>
              </div>
            </section>

            <section className="principles-section" id="how-we-work">
              <div className="principle-grid">
                {principles.map((item) => (
                  <article className="principle-card" key={item.number}>
                    <div className="principle-top">
                      <span>{item.number}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </article>
                ))}
              </div>
            </section>

            <footer className="home-footer">
              <Brand />
              <span>Built through collaboration, one contribution at a time.</span>
              <span className="footer-year">© 2026</span>
            </footer>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
