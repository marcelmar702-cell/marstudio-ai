import { useEffect, useState, type FormEvent } from "react";
import {
  Image as ImageIcon,
  Layers,
  PenTool,
  Plus,
  Trash2,
  Video,
  X
} from "lucide-react";

import { supabase } from "@/integrations/supabase/client";
import { useI18n } from "@/i18n";
import "@/styles/library.css";

type ProjectType = "image" | "video" | "copy";

type Project = {
  id: string;
  name: string;
  type: ProjectType;
  status: string;
  created_at: string;
  updated_at: string;
};

const COLUMNS = "id, name, type, status, created_at, updated_at";

async function listProjects() {
  const { data, error } = await supabase
    .from("projects")
    .select(COLUMNS)
    .order("updated_at", { ascending: false });
  return { data: (data ?? []) as Project[], error: error?.message ?? null };
}

async function createProject(name: string, type: ProjectType) {
  const { data, error } = await supabase
    .from("projects")
    .insert({ name, type })
    .select(COLUMNS)
    .single();
  return { data: data as Project | null, error: error?.message ?? null };
}

async function deleteProject(id: string) {
  const { error } = await supabase.from("projects").delete().eq("id", id);
  return error?.message ?? null;
}

type Texts = {
  title: string;
  newProject: string;
  nameLabel: string;
  namePlaceholder: string;
  typeLabel: string;
  types: Record<ProjectType, string>;
  create: string;
  creating: string;
  cancel: string;
  delete: string;
  confirmDelete: string;
  loading: string;
  empty: string;
  updated: string;
  statuses: Record<string, string>;
  stats: { videos: string; images: string; texts: string; total: string };
  loadError: string;
  saveError: string;
  deleteError: string;
};

const texts: Record<string, Texts> = {
  fr: {
    title: "Mes projets",
    newProject: "Nouveau projet",
    nameLabel: "Nom du projet",
    namePlaceholder: "Exemple : Promo de décembre",
    typeLabel: "Type",
    types: { image: "Image", video: "Vidéo", copy: "Texte" },
    create: "Créer",
    creating: "Création...",
    cancel: "Annuler",
    delete: "Supprimer",
    confirmDelete: "Supprimer ce projet ? Cette action est définitive.",
    loading: "Chargement...",
    empty: "Aucun projet pour l'instant. Touchez « Nouveau projet » pour commencer.",
    updated: "Modifié le",
    statuses: { draft: "Brouillon", saved: "Enregistré", archived: "Archivé" },
    stats: { videos: "Vidéos", images: "Images", texts: "Textes", total: "Total" },
    loadError: "Impossible de charger vos projets : ",
    saveError: "Impossible de créer le projet : ",
    deleteError: "Impossible de supprimer le projet : "
  },
  en: {
    title: "My projects",
    newProject: "New project",
    nameLabel: "Project name",
    namePlaceholder: "Example: December promo",
    typeLabel: "Type",
    types: { image: "Image", video: "Video", copy: "Text" },
    create: "Create",
    creating: "Creating...",
    cancel: "Cancel",
    delete: "Delete",
    confirmDelete: "Delete this project? This cannot be undone.",
    loading: "Loading...",
    empty: "No projects yet. Tap “New project” to get started.",
    updated: "Updated",
    statuses: { draft: "Draft", saved: "Saved", archived: "Archived" },
    stats: { videos: "Videos", images: "Images", texts: "Texts", total: "Total" },
    loadError: "Could not load your projects: ",
    saveError: "Could not create the project: ",
    deleteError: "Could not delete the project: "
  },
  ln: {
    title: "Misala na ngai",
    newProject: "Mosala ya sika",
    nameLabel: "Nkombo ya mosala",
    namePlaceholder: "Ndakisa : Promotion ya Décembre",
    typeLabel: "Lolenge",
    types: { image: "Elilingi", video: "Vidéo", copy: "Makomi" },
    create: "Kosala",
    creating: "Ezali kosalama...",
    cancel: "Kotika",
    delete: "Kolongola",
    confirmDelete: "Olingi kolongola mosala oyo? Ekozongela te.",
    loading: "Zela moke...",
    empty: "Mosala moko te naino. Banda na « Mosala ya sika ».",
    updated: "Ebongolami",
    statuses: { draft: "Brouillon", saved: "Abombami", archived: "Archivé" },
    stats: { videos: "Bavidéo", images: "Bililingi", texts: "Makomi", total: "Mobimba" },
    loadError: "Tokoki kolakisa misala na yo te: ",
    saveError: "Tokoki kosala mosala te: ",
    deleteError: "Tokoki kolongola mosala te: "
  }
};

const typeIcons = {
  image: <ImageIcon size={18} />,
  video: <Video size={18} />,
  copy: <PenTool size={18} />
};

export default function ProjectLibrary() {
  const { language } = useI18n();
  const tx = texts[language.code] ?? texts.fr;

  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [formError, setFormError] = useState("");
  const [name, setName] = useState("");
  const [type, setType] = useState<ProjectType>("image");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;

    async function load() {
      const result = await listProjects();
      if (!active) return;
      if (result.error) {
        setError(tx.loadError + result.error);
      } else {
        setProjects(result.data);
      }
      setLoading(false);
    }

    load();
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!modalOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setModalOpen(false);
    }

    document.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [modalOpen]);

  function openModal() {
    setFormError("");
    setModalOpen(true);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanName = name.trim();
    if (!cleanName) return;

    setBusy(true);
    setFormError("");
    const result = await createProject(cleanName, type);
    setBusy(false);

    const created = result.data;
    if (result.error || !created) {
      setFormError(tx.saveError + (result.error ?? ""));
      return;
    }

    setProjects(current => [created, ...current]);
    setName("");
    setModalOpen(false);
  }

  async function remove(project: Project) {
    if (!window.confirm(tx.confirmDelete)) return;

    const message = await deleteProject(project.id);
    if (message) {
      setError(tx.deleteError + message);
      return;
    }

    setProjects(current => current.filter(item => item.id !== project.id));
  }

  const count = (kind: ProjectType) =>
    projects.filter(project => project.type === kind).length;

  return (
    <section className="lib">
      <div className="lib-header">
        <h2>{tx.title}</h2>
        <button
          type="button"
          className="button-primary lib-new"
          onClick={openModal}
        >
          <Plus size={16} /> {tx.newProject}
        </button>
      </div>

      <div className="lib-stats">
        <div className="lib-stat-row">
          <span>{tx.stats.videos}</span>
          <strong>{count("video")}</strong>
        </div>
        <div className="lib-stat-row">
          <span>{tx.stats.images}</span>
          <strong>{count("image")}</strong>
        </div>
        <div className="lib-stat-row">
          <span>{tx.stats.texts}</span>
          <strong>{count("copy")}</strong>
        </div>
        <div className="lib-stat-row lib-stat-total">
          <span>{tx.stats.total}</span>
          <strong>{projects.length}</strong>
        </div>
      </div>

      {error && <div className="lib-error" role="alert">{error}</div>}

      {loading ? (
        <p className="lib-empty">{tx.loading}</p>
      ) : projects.length === 0 ? (
        <div className="lib-empty">
          <Layers size={24} />
          <span>{tx.empty}</span>
        </div>
      ) : (
        <ul className="lib-list">
          {projects.map(project => (
            <li className="lib-item" key={project.id}>
              <span className={`lib-type lib-type-${project.type}`}>
                {typeIcons[project.type]}
              </span>
              <div className="lib-info">
                <strong>{project.name}</strong>
                <small>
                  {tx.types[project.type]} · {tx.statuses[project.status] ?? project.status} · {tx.updated}{" "}
                  {new Date(project.updated_at).toLocaleDateString(language.code)}
                </small>
              </div>
              <button
                type="button"
                className="lib-delete"
                aria-label={tx.delete}
                onClick={() => remove(project)}
              >
                <Trash2 size={16} />
              </button>
            </li>
          ))}
        </ul>
      )}

      {modalOpen && (
        <div
          className="lib-backdrop"
          onClick={event => {
            if (event.target === event.currentTarget) setModalOpen(false);
          }}
        >
          <div
            className="lib-modal"
            role="dialog"
            aria-modal="true"
            aria-label={tx.newProject}
          >
            <button
              type="button"
              className="lib-close"
              aria-label={tx.cancel}
              onClick={() => setModalOpen(false)}
            >
              <X size={18} />
            </button>

            <h3>{tx.newProject}</h3>

            <form className="lib-form" onSubmit={submit}>
              <label>
                {tx.nameLabel}
                <input
                  value={name}
                  onChange={event => setName(event.target.value)}
                  placeholder={tx.namePlaceholder}
                  maxLength={120}
                  required
                  autoFocus
                />
              </label>
              <label>
                {tx.typeLabel}
                <select
                  value={type}
                  onChange={event => setType(event.target.value as ProjectType)}
                >
                  <option value="image">{tx.types.image}</option>
                  <option value="video">{tx.types.video}</option>
                  <option value="copy">{tx.types.copy}</option>
                </select>
              </label>

              {formError && (
                <div className="lib-error" role="alert">{formError}</div>
              )}

              <div className="lib-form-actions">
                <button className="button-primary" disabled={busy}>
                  {busy ? tx.creating : tx.create}
                </button>
                <button
                  type="button"
                  className="lib-cancel"
                  onClick={() => setModalOpen(false)}
                >
                  {tx.cancel}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
