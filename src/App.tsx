
import { useState, type FormEvent } from "react";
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

function LoadingScreen() {
  return (
    <div className="loading-screen">
      <div className="loading-orb" />
      <p>Préparation de votre studio...</p>
    </div>
  );
}

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) return <LoadingScreen />;

  return user ? <>{children}</> : <Navigate to="/login" replace />;
}

function Navbar() {
  const { user, signOut } = useAuth();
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
        <a href="#features">Fonctionnalités</a>
        <a href="#about">Notre studio</a>
      </nav>

      <div className="nav-actions">
        {user ? (
          <>
            <Link to="/dashboard" className="nav-login">Mon espace</Link>
            <button className="nav-logout" onClick={logout}>
              <LogOut size={16} />
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-login">Connexion</Link>
            <Link to="/signup" className="button-primary nav-cta">
              Commencer <ArrowRight size={16} />
            </Link>
          </>
        )}
      </div>
    </header>
  );
}

function LandingPage() {
  return (
    <main className="landing">
      <Navbar />

      <section className="hero">
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />

        <div className="hero-content">
          <div className="eyebrow">
            <Sparkles size={15} />
            LE STUDIO PUBLICITAIRE INTELLIGENT
          </div>

          <h1>
            Transformez vos produits en
            <span className="gradient-text"> publicités exceptionnelles.</span>
          </h1>

          <p className="hero-description">
            Créez des visuels professionnels, des vidéos promotionnelles
            et des textes commerciaux pour attirer plus de clients.
            Tout dans un seul studio.
          </p>

          <div className="hero-buttons">
            <Link to="/signup" className="button-primary button-large">
              Créer mes publicités <ArrowRight size={19} />
            </Link>
            <a href="#features" className="button-secondary button-large">
              Découvrir le studio
            </a>
          </div>

          <div className="hero-note">
            <span className="status-dot" />
            Votre espace de création publicitaire
          </div>
        </div>

        <div className="hero-preview">
          <div className="preview-window">
            <div className="preview-top">
              <div className="window-dots"><i /><i /><i /></div>
              <span>MARSTUDIO CREATIVE SPACE</span>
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
                  <span>Votre créativité, sans limites.</span>
                  <small>ESPACE CRÉATIF</small>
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
                  <div><Image size={17} /><span>Publicité image</span></div>
                  <div><Video size={17} /><span>Vidéo</span></div>
                  <div><PenTool size={17} /><span>Texte marketing</span></div>
                </div>
              </div>
            </div>
          </div>
          <div className="floating-chip chip-top"><Zap size={15} /> Création intelligente</div>
          <div className="floating-chip chip-bottom"><Sparkles size={15} /> Studio créatif</div>
        </div>
      </section>

      <section className="features-section" id="features">
        <div className="section-heading">
          <span className="eyebrow">VOTRE STUDIO TOUT-EN-UN</span>
          <h2>Tout ce qu'il faut pour <span className="gradient-text">faire vendre.</span></h2>
          <p>Trois outils complémentaires pour donner une nouvelle dimension à votre communication.</p>
        </div>

        <div className="feature-grid">
          <FeatureCard
            icon={<Image />}
            number="01"
            title="Studio Image"
            description="Créez des affiches publicitaires, des promotions et des visuels professionnels pour vos produits."
            color="purple"
          />
          <FeatureCard
            icon={<Video />}
            number="02"
            title="Studio Vidéo"
            description="Transformez vos photos de produits en vidéos promotionnelles avec textes, musique et animations."
            color="blue"
          />
          <FeatureCard
            icon={<PenTool />}
            number="03"
            title="Copywriter IA"
            description="Préparez des slogans, descriptions commerciales et messages publicitaires convaincants."
            color="pink"
          />
        </div>
      </section>

      <section className="bottom-cta" id="about">
        <div className="cta-glow" />
        <Sparkles size={28} />
        <h2>Votre prochaine publicité commence ici.</h2>
        <p>Donnez à votre entreprise une image qui attire l'attention.</p>
        <Link to="/signup" className="button-primary button-large">
          Rejoindre MarSTUDIO AI <ArrowRight size={18} />
        </Link>
      </section>

      <footer className="footer">
        <Link to="/" className="brand">
          <span className="brand-icon"><Sparkles size={18} /></span>
          <span>Mar<span className="brand-accent">STUDIO</span><small> AI</small></span>
        </Link>
        <span>© 2026 MarSTUDIO AI. Tous droits réservés.</span>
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
  icon: React.ReactNode;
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
        setMessage("Inscription envoyée. Vérifiez votre adresse e-mail si une confirmation est demandée.");
      } else {
        navigate("/dashboard");
      }
    } catch {
      setMessage("Une erreur inattendue est survenue. Réessayez.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-glow" />
      <Link to="/" className="brand auth-brand">
        <span className="brand-icon"><Sparkles /></span>
        <span>Mar<span className="brand-accent">STUDIO</span><small> AI</small></span>
      </Link>

      <form className="auth-card" onSubmit={submit}>
        <div className="auth-icon"><Sparkles size={25} /></div>
        <span className="eyebrow">VOTRE ESPACE CRÉATIF</span>
        <h1>{mode === "login" ? "Bon retour !" : "Créer un compte"}</h1>
        <p>{mode === "login"
          ? "Connectez-vous pour retrouver votre studio."
          : "Rejoignez votre nouveau studio publicitaire."
        }</p>

        {mode === "signup" && (
          <label className="form-field">
            <span>Nom complet</span>
            <div className="input-wrap">
              <User size={18} />
              <input value={name} onChange={e => setName(e.target.value)}
                placeholder="Votre nom" required />
            </div>
          </label>
        )}

        <label className="form-field">
          <span>Adresse e-mail</span>
          <div className="input-wrap">
            <Mail size={18} />
            <input type="email" value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="nom@exemple.com" required />
          </div>
        </label>

        <label className="form-field">
          <span>Mot de passe</span>
          <div className="input-wrap">
            <Lock size={18} />
            <input type="password" value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Au moins 6 caractères"
              minLength={6} required />
          </div>
        </label>

        {message && <div className="auth-message" role="status">{message}</div>}

        <button className="button-primary auth-submit" disabled={busy}>
          {busy ? "Veuillez patienter..." :
            mode === "login" ? "Se connecter" : "Créer mon compte"}
          {!busy && <ArrowRight size={18} />}
        </button>

        <div className="auth-switch">
          {mode === "login" ? "Vous n'avez pas de compte ?" : "Vous avez déjà un compte ?"}
          {" "}
          <Link to={mode === "login" ? "/signup" : "/login"}>
            {mode === "login" ? "S'inscrire" : "Se connecter"}
          </Link>
        </div>
      </form>
    </main>
  );
}

function DashboardPage() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  async function logout() {
    const error = await signOut();
    if (!error) navigate("/");
    else alert(error);
  }

  const tools = [
    { icon: <Image />, title: "Studio Image", text: "Créer une publicité visuelle", path: "/studio/image" },
    { icon: <Video />, title: "Studio Vidéo", text: "Créer une vidéo promotionnelle", path: "/studio/video" },
    { icon: <PenTool />, title: "Copywriter IA", text: "Rédiger vos textes marketing", path: "/studio/copy" }
  ];

  return (
    <main className="dashboard-page">
      <header className="dashboard-header">
        <Link to="/" className="brand">
          <span className="brand-icon"><Sparkles /></span>
          <span>Mar<span className="brand-accent">STUDIO</span><small> AI</small></span>
        </Link>
        <button className="nav-logout" onClick={logout}><LogOut size={17} /> Déconnexion</button>
      </header>

      <section className="dashboard-content">
        <span className="eyebrow"><LayoutDashboard size={15} /> VOTRE ESPACE DE TRAVAIL</span>
        <h1>Bienvenue dans votre <span className="gradient-text">studio.</span></h1>
        <p className="dashboard-email">{user?.email}</p>

        <div className="dashboard-intro">
          <div>
            <h2>Que souhaitez-vous créer aujourd'hui ?</h2>
            <p>Choisissez un outil pour commencer votre publicité.</p>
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
            <strong>Vos créations apparaîtront ici</strong>
            <p>Votre espace projets sera disponible avec la sauvegarde Supabase.</p>
          </div>
        </div>
      </section>
    </main>
  );
}

function StudioPlaceholder({ title }: { title: string }) {
  return (
    <main className="dashboard-page">
      <header className="dashboard-header">
        <Link to="/dashboard" className="brand">
          <span className="brand-icon"><Sparkles /></span>
          <span>Mar<span className="brand-accent">STUDIO</span><small> AI</small></span>
        </Link>
        <Link to="/dashboard" className="nav-login">Retour au tableau de bord</Link>
      </header>
      <section className="studio-placeholder">
        <div className="auth-icon"><WandSparkles size={28} /></div>
        <span className="eyebrow">MARSTUDIO CREATIVE ENGINE</span>
        <h1>{title}</h1>
        <p>Le moteur de création de cet espace sera construit dans la prochaine étape.</p>
        <Link to="/dashboard" className="button-primary button-large">Retour au studio</Link>
      </section>
    </main>
  );
}

function AppRoutes() {
  const { user, loading } = useAuth();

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
        <ProtectedRoute><StudioPlaceholder title="Studio Image" /></ProtectedRoute>
      } />
      <Route path="/studio/video" element={
        <ProtectedRoute><StudioPlaceholder title="Studio Vidéo" /></ProtectedRoute>
      } />
      <Route path="/studio/copy" element={
        <ProtectedRoute><StudioPlaceholder title="Copywriter IA" /></ProtectedRoute>
      } />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}
