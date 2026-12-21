import { Link } from "react-router-dom";
import { Sparkles, WandSparkles } from "lucide-react";

import { useI18n } from "@/i18n";
import LanguageSelector from "@/components/LanguageSelector";

export { default as StudioImagePage } from "@/pages/StudioImage";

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

export function StudioVideoPage() {
  const { t } = useI18n();
  return <StudioPlaceholder title={t.features.videoTitle} />;
}

export function StudioCopyPage() {
  const { t } = useI18n();
  return <StudioPlaceholder title={t.features.copyTitle} />;
}
