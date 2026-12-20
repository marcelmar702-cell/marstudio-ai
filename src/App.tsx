import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode
} from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Link,
  useNavigate
} from "react-router-dom";
import {
  Sparkles,
  Image,
  Video,
  PenTool,
  Layers,
  ArrowRight,
  WandSparkles,
  LogOut,
  LayoutDashboard,
  Lock,
  Mail,
  User,
  Zap
} from "lucide-react";

import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { I18nProvider, useI18n } from "@/i18n";
import LanguageSelector from "@/components/LanguageSelector";

function Reveal({
  children,
  delay = 0
}: {
  children: ReactNode;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "reveal-in" : ""}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function LoadingScreen() {
  const { t } = useI18n();

  return (
    <div className="loading-screen">
      <div className="loading-orb" />
      <p>{t.loading}</p>
    </div>
  );
}

function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) return <LoadingScreen />;

  return user ? <>{children}</> : <Navigate to="/login" replace />;
}

function Navbar() {
  const { user, signOut } = useAuth();
  const { t } = useI18n();
  const navigate = useNavigate();

  async function logout() {
    const error = await signOut();
    if (!error) navigate("/");
    else alert(error);
  }

  return (
    <header className="navbar">
      <Link to="/" className="brand">
        <span className="brand-icon"><Sparkles size={22} /></span>
        <span>Mar<span className="brand-accent">STUDIO</span><small> AI</small></span>
      </Link>

      <nav className="nav-links">
        <a href="#features">{t.nav.features}</a>
        <a href="#about">{t.nav.studio}</a>
      </nav>

      <div className="nav-actions">
        <LanguageSelector />
        {user ? (
          <>
            <Link to="/dashboard" className="nav-login">{t.nav.mySpace}</Link>
            <button className="nav-logout" onClick={logout}>
              <LogOut size={16} />
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-login">{t.nav.login}</Link>
            <Link to="/signup" className="button-primary nav-cta">
              {t.nav.start} <ArrowRight size={16} />
            </Link>
          </>
        )}
      </div>
    </header>
  );
}

function LandingPage() {
  const { t } = useI18n();

  return (
    <main className="landing">
      <Navbar />

      <section className="hero">
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />

        <div className="hero-content">
          <div className="eyebrow">
            <Sparkles size={15} />
            {t.hero.eyebrow}
          </div>

          <h1>
            {t.hero.titleBefore}{" "}
            <span className="gradient-text">{t.hero.titleAccent}</span>
          </h1>

          <p className="hero-description">{t.hero.description}</p>

          <div className="hero-buttons">
            <Link to="/signup" className="button-primary button-large">
              {t.hero.ctaMain} <ArrowRight size={19} />
            </Link>
            <a href="#features" className="button-secondary button-large">
              {t.hero.ctaSecondary}
            </a>
          </div>

          <div className="hero-note">
            <span className="status-dot" />
            {t.hero.note}
          </div>
        </div>

        <div className="hero-preview">
          <div className="preview-window">
            <div className="preview-top">
              <div className="window-dots"><i /><i /><i /></div>
              <span>{t.preview.top}</span>
              <Sparkles size={16} />
            </div>

            <div className="preview-workspace">
              <div className="preview-sidebar">
                <div className="preview-logo"><Sparkles /></div>
                <div className="preview-side-active"><Image /></div>
                <div><Video /></div>
                <div><PenTool /></div>
                <div><Layers /></div>
              </div>

              <div className="preview-main">
                <div className="preview-heading">
                  <span>{t.preview.heading}</span>
                  <small>{t.preview.space}</small>
                </div>

                <div className="preview-art">
                  <div className="art-glow" />
                  <div className="art-content">
                    <span>NEW COLLECTION</span>
                    <strong>MAKE IT<br />STAND OUT.</strong>
                    <small>YOUR BRAND. YOUR MOMENT.</small>
                  </div>
                  <div className="art-orb" />
                </div>

                <div className="preview-tools">
                  <div><Image size={17} /><span>{t.preview.toolImage}</span></div>
                  <div><Video size={17} /><span>{t.preview.toolVideo}</span></div>
                  <div><PenTool size={17} /><span>{t.preview.toolCopy}</span></div>
                </div>
              </div>
            </div>
          </div>
          <div className="floating-chip chip-top"><Zap size={15} /> {t.preview.chipTop}</div>
          <div className="floating-chip chip-bottom"><Sparkles size={15} /> {t.preview.chipBottom}</div>
        </div>
      </section>

      <section className="features-section" id="features">
        <Reveal>
          <div className="section-heading">
            <span className="eyebrow">{t.features.eyebrow}</span>
            <h2>
              {t.features.titleBefore}{" "}
              <span className="gradient-text">{t.features.titleAccent}</span>
            </h2>
            <p>{t.features.subtitle}</p>
          </div>
        </Reveal>

        <div className="feature-grid">
          <Reveal delay={0}>
            <FeatureCard
              icon={<Image />}
              number="01"
              title={t.features.imageTitle}
              description={t.features.imageText}
              color="purple"
            />
          </Reveal>
          <Reveal delay={150}>
            <FeatureCard
              icon={<Video />}
              number="02"
              title={t.features.videoTitle}
              description={t.features.videoText}
              color="blue"
            />
          </Reveal>
          <Reveal delay={300}>
            <FeatureCard
              icon={<PenTool />}
              number="03"
              title={t.features.copyTitle}
              description={t.features.copyText}
              color="pink"
            />
          </Reveal>
        </div>
      </section>

      <section className="bottom-cta" id="about">
        <div className="cta-glow" />
        <Sparkles size={28} />
        <h2>{t.cta.title}</h2>
        <p>{t.cta.text}</p>
        <Link to="/signup" className="button-primary button-large">
          {t.cta.button} <ArrowRight size={18} />
        </Link>
      </section>

      <footer className="footer">
        <Link to="/" className="brand">
          <span className="brand-icon"><Sparkles size={18} /></span>
          <span>Mar<span className="brand-accent">STUDIO</span><small> AI</small></span>
        </Link>
        <span>{t.footer.rights}</span>
      </footer>
    </main>
  );
}

function FeatureCard({
  icon,
  number,
  title,
  description,
  color
}: {
  icon: ReactNode;
  number: string;
  title: string;
  description: string;
  color: string;
}) {
  return (
    <div className={`feature-card ${color}`}>
      <div className="feature-card-top">
        <div className="feature-icon">{icon}</div>
        <span>{number}</span>
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
      <span className="feature-decoration"><WandSparkles size={65} /></span>
    </div>
  );
}

function AuthPage({ mode }: { mode: "login" | "signup" }) {
  const { signIn, signUp } = useAuth();
  const { t } = useI18n();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setBusy(true);

    try {
      const error = mode === "login"
        ? await signIn(email, password)
        : await signUp(email, password, name);

      if (error) {
        setMessage(error);
      } else if (mode === "signup") {
        setMessage(t.auth.signupSent);
      } else {
        navigate("/dashboard");
      }
    } catch {
      setMessage(t.auth.unexpected);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-glow" />
      <LanguageSelector className="auth-lang" />
      <Link to="/" className="brand auth-brand">
        <span className="brand-icon"><Sparkles /></span>
        <span>Mar<span className="brand-accent">STUDIO</span><small> AI</small></span>
      </Link>

      <form className="auth-card" onSubmit={submit}>
        <div className="auth-icon"><Sparkles size={25} /></div>
        <span className="eyebrow">{t.auth.space}</span>
        <h1>{mode === "login" ? t.auth.loginTitle : t.auth.signupTitle}</h1>
        <p>{mode === "login" ? t.auth.loginText : t.auth.signupText}</p>

        {mode === "signup" && (
          <label className="form-field">
            <span>{t.auth.fullName}</span>
            <div className="input-wrap">
              <User size={18} />
              <input value={name} onChange={e => setName(e.target.value)}
                placeholder={t.auth.namePlaceholder} required />
            </div>
          </label>
        )}

        <label className="form-field">
          <span>{t.auth.email}</span>
          <div className="input-wrap">
            <Mail size={18} />
            <input type="email" value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="nom@exemple.com" required />
          </div>
        </label>

        <label className="form-field">
          <span>{t.auth.password}</span>
          <div className="input-wrap">
            <Lock size={18} />
            <input type="password" value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder={t.auth.passwordPlaceholder}
              minLength={6} required />
          </div>
        </label>

        {message && <div className="auth-message" role="status">{message}</div>}

        <button className="button-primary auth-submit" disabled={busy}>
          {busy ? t.auth.wait :
            mode === "login" ? t.auth.loginButton : t.auth.signupButton}
          {!busy && <ArrowRight size={18} />}
        </button>

        <div className="auth-switch">
          {mode === "login" ? t.auth.noAccount : t.auth.haveAccount}
          {" "}
          <Link to={mode === "login" ? "/signup" : "/login"}>
            {mode === "login" ? t.auth.signupLink : t.auth.loginLink}
          </Link>
        </div>
      </form>
    </main>
  );
}

function DashboardPage() {
  const { user, signOut } = useAuth();
  const { t } = useI18n();
  const navigate = useNavigate();

  async function logout() {
    const error = await signOut();
    if (!error) navigate("/");
    else alert(error);
  }

  const tools = [
    { icon: <Image />, title: t.features.imageTitle, text: t.dashboard.imageText, path: "/studio/image" },
    { icon: <Video />, title: t.features.videoTitle, text: t.dashboard.videoText, path: "/studio/video" },
    { icon: <PenTool />, title: t.features.copyTitle, text: t.dashboard.copyText, path: "/studio/copy" }
  ];

  return (
    <main className="dashboard-page">
      <header className="dashboard-header">
        <Link to="/" className="brand">
          <span className="brand-icon"><Sparkles /></span>
          <span>Mar<span className="brand-accent">STUDIO</span><small> AI</small></span>
        </Link>
        <div className="header-actions">
          <LanguageSelector />
          <button className="nav-logout" onClick={logout}>
            <LogOut size={17} /> {t.dashboard.logout}
          </button>
        </div>
      </header>

      <section className="dashboard-content">
        <span className="eyebrow"><LayoutDashboard size={15} /> {t.dashboard.workspace}</span>
        <h1>
          {t.dashboard.welcomeBefore}{" "}
          <span className="gradient-text">{t.dashboard.welcomeAccent}</span>
        </h1>
        <p className="dashboard-email">{user?.email}</p>

        <div className="dashboard-intro">
          <div>
            <h2>{t.dashboard.whatCreate}</h2>
            <p>{t.dashboard.choose}</p>
          </div>
          <Sparkles size={35} />
        </div>

        <div className="dashboard-tools">
          {tools.map(tool => (
            <Link to={tool.path} className="dashboard-tool" key={tool.path}>
              <div className="feature-icon">{tool.icon}</div>
              <h3>{tool.title}</h3>
              <p>{tool.text}</p>
              <span className="tool-arrow"><ArrowRight /></span>
            </Link>
          ))}
        </div>

        <div className="dashboard-empty">
          <Layers size={25} />
          <div>
            <strong>{t.dashboard.emptyTitle}</strong>
            <p>{t.dashboard.emptyText}</p>
          </div>
        </div>
      </section>
    </main>
  );
}

function StudioPlaceholder({ title }: { title: string }) {
  const { t } = useI18n();

  return (
    <main className="dashboard-page">
      <header className="dashboard-header">
        <Link to="/dashboard" className="brand">
          <span className="brand-icon"><Sparkles /></span>
          <span>Mar<span className="brand-accent">STUDIO</span><small> AI</small></span>
        </Link>
        <div className="header-actions">
          <LanguageSelector />
          <Link to="/dashboard" className="nav-login">{t.dashboard.back}</Link>
        </div>
      </header>
      <section className="studio-placeholder">
        <div className="auth-icon"><WandSparkles size={28} /></div>
        <span className="eyebrow">{t.studio.engine}</span>
        <h1>{title}</h1>
        <p>{t.studio.soon}</p>
        <Link to="/dashboard" className="button-primary button-large">{t.studio.back}</Link>
      </section>
    </main>
  );
}

function AppRoutes() {
  const { user, loading } = useAuth();
  const { t } = useI18n();

  if (loading) return <LoadingScreen />;

  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <AuthPage mode="login" />} />
      <Route path="/signup" element={user ? <Navigate to="/dashboard" /> : <AuthPage mode="signup" />} />
      <Route path="/dashboard" element={
        <ProtectedRoute><DashboardPage /></ProtectedRoute>
      } />
      <Route path="/studio/image" element={
        <ProtectedRoute><StudioPlaceholder title={t.features.imageTitle} /></ProtectedRoute>
      } />
      <Route path="/studio/video" element={
        <ProtectedRoute><StudioPlaceholder title={t.features.videoTitle} /></ProtectedRoute>
      } />
      <Route path="/studio/copy" element={
        <ProtectedRoute><StudioPlaceholder title={t.features.copyTitle} /></ProtectedRoute>
      } />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <AuthProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </AuthProvider>
    </I18nProvider>
  );
}
