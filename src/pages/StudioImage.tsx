import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { Link } from "react-router-dom";
import { Download, ImagePlus, Sparkles, X } from "lucide-react";

import { useI18n } from "@/i18n";
import LanguageSelector from "@/components/LanguageSelector";
import "@/styles/studio-image.css";

type FormatId = "square" | "story" | "facebook";
type StyleId = "neon" | "light" | "promo" | "gold";

type AdData = {
  name: string;
  price: string;
  oldPrice: string;
  promo: string;
  slogan: string;
};

type AdStyle = {
  bg1: string;
  bg2: string;
  text: string;
  muted: string;
  accent: string;
};

const FORMATS: Record<FormatId, { w: number; h: number }> = {
  square: { w: 1080, h: 1080 },
  story: { w: 1080, h: 1920 },
  facebook: { w: 1200, h: 630 }
};

const STYLES: Record<StyleId, AdStyle> = {
  neon: { bg1: "#0b0f2a", bg2: "#3b1a7a", text: "#ffffff", muted: "#c4b5fd", accent: "#8b5cf6" },
  light: { bg1: "#ffffff", bg2: "#e0e7ff", text: "#111827", muted: "#4b5563", accent: "#4f46e5" },
  promo: { bg1: "#7f1d1d", bg2: "#dc2626", text: "#ffffff", muted: "#fecaca", accent: "#facc15" },
  gold: { bg1: "#0a0a0a", bg2: "#262016", text: "#fff7e0", muted: "#d6c28a", accent: "#d4a017" }
};

const FONT_TITLE = "'Space Grotesk', 'DM Sans', sans-serif";
const FONT_BODY = "'DM Sans', sans-serif";

type Texts = {
  subtitle: string;
  previewLabel: string;
  format: string;
  formats: Record<FormatId, string>;
  style: string;
  styles: Record<StyleId, string>;
  accent: string;
  images: string;
  addPhoto: string;
  changePhoto: string;
  addLogo: string;
  changeLogo: string;
  remove: string;
  details: string;
  fields: { name: string; price: string; oldPrice: string; promo: string; slogan: string };
  exportTitle: string;
  exportPng: string;
  exportJpeg: string;
  exportDone: string;
  exportError: string;
  notImage: string;
  tooBig: string;
  loadError: string;
  photoPlaceholder: string;
  sample: AdData;
};

const texts: Record<string, Texts> = {
  fr: {
    subtitle: "Composez une publicité professionnelle à partir de votre produit.",
    previewLabel: "Aperçu de la publicité",
    format: "Format",
    formats: {
      square: "Carré · Facebook, Instagram",
      story: "Story · WhatsApp, Instagram",
      facebook: "Bannière · Facebook"
    },
    style: "Style",
    styles: { neon: "Néon", light: "Clair", promo: "Promo", gold: "Or et noir" },
    accent: "Couleur d'accent",
    images: "Images",
    addPhoto: "Ajouter la photo du produit",
    changePhoto: "Changer la photo du produit",
    addLogo: "Ajouter le logo",
    changeLogo: "Changer le logo",
    remove: "Retirer",
    details: "Textes",
    fields: {
      name: "Nom du produit",
      price: "Prix",
      oldPrice: "Ancien prix (facultatif)",
      promo: "Promotion (facultatif)",
      slogan: "Slogan (facultatif)"
    },
    exportTitle: "Exporter",
    exportPng: "Télécharger en PNG",
    exportJpeg: "Télécharger en JPEG",
    exportDone: "Fichier créé. Vérifiez vos téléchargements.",
    exportError: "Impossible de créer le fichier. Réessayez.",
    notImage: "Ce fichier n'est pas une image.",
    tooBig: "Image trop lourde (15 Mo maximum).",
    loadError: "Impossible de lire cette image.",
    photoPlaceholder: "Photo du produit",
    sample: {
      name: "Sac à main élégant",
      price: "25 $",
      oldPrice: "30 $",
      promo: "-20 %",
      slogan: "Le style qui vous ressemble"
    }
  },
  en: {
    subtitle: "Compose a professional ad from your product.",
    previewLabel: "Ad preview",
    format: "Format",
    formats: {
      square: "Square · Facebook, Instagram",
      story: "Story · WhatsApp, Instagram",
      facebook: "Banner · Facebook"
    },
    style: "Style",
    styles: { neon: "Neon", light: "Light", promo: "Promo", gold: "Gold and black" },
    accent: "Accent color",
    images: "Images",
    addPhoto: "Add the product photo",
    changePhoto: "Change the product photo",
    addLogo: "Add the logo",
    changeLogo: "Change the logo",
    remove: "Remove",
    details: "Texts",
    fields: {
      name: "Product name",
      price: "Price",
      oldPrice: "Old price (optional)",
      promo: "Promotion (optional)",
      slogan: "Slogan (optional)"
    },
    exportTitle: "Export",
    exportPng: "Download as PNG",
    exportJpeg: "Download as JPEG",
    exportDone: "File created. Check your downloads.",
    exportError: "Could not create the file. Please try again.",
    notImage: "This file is not an image.",
    tooBig: "Image too large (15 MB maximum).",
    loadError: "Could not read this image.",
    photoPlaceholder: "Product photo",
    sample: {
      name: "Elegant handbag",
      price: "$25",
      oldPrice: "$30",
      promo: "-20%",
      slogan: "The style that suits you"
    }
  },
  ln: {
    subtitle: "Sala publisité ya kitoko na kosalela elilingi ya eloko na yo.",
    previewLabel: "Elilingi ya publisité",
    format: "Lolenge",
    formats: {
      square: "Carré · Facebook, Instagram",
      story: "Story · WhatsApp, Instagram",
      facebook: "Bannière · Facebook"
    },
    style: "Motuya ya kitoko",
    styles: { neon: "Néon", light: "Pole", promo: "Promo", gold: "Wolo na moindo" },
    accent: "Langi ya liboso",
    images: "Bililingi",
    addPhoto: "Kobakisa elilingi ya eloko",
    changePhoto: "Kobongola elilingi ya eloko",
    addLogo: "Kobakisa logo",
    changeLogo: "Kobongola logo",
    remove: "Kolongola",
    details: "Makomi",
    fields: {
      name: "Nkombo ya eloko",
      price: "Ntalo",
      oldPrice: "Ntalo ya kala (soki olingi)",
      promo: "Promotion (soki olingi)",
      slogan: "Slogan (soki olingi)"
    },
    exportTitle: "Kobimisa",
    exportPng: "Kokotisa na PNG",
    exportJpeg: "Kokotisa na JPEG",
    exportDone: "Fichier esili kosalama. Tala téléchargements na yo.",
    exportError: "Tokoki kosala fichier te. Meká lisusu.",
    notImage: "Fichier oyo ezali elilingi te.",
    tooBig: "Elilingi ezali kilo mingi (15 Mo na mokuse).",
    loadError: "Tokoki kotanga elilingi oyo te.",
    photoPlaceholder: "Elilingi ya eloko",
    sample: {
      name: "Sac ya kitoko",
      price: "25 $",
      oldPrice: "30 $",
      promo: "-20 %",
      slogan: "Elengi oyo ekoki na yo"
    }
  }
};

function hexToRgba(hex: string, alpha: number) {
  const value = hex.replace("#", "");
  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function readableOn(hex: string) {
  const value = hex.replace("#", "");
  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.6 ? "#111827" : "#ffffff";
}

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number) {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = "";

  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }

  if (line) lines.push(line);
  return lines;
}

function drawParagraph(
  ctx: CanvasRenderingContext2D,
  text: string,
  options: {
    x: number;
    y: number;
    maxWidth: number;
    size: number;
    weight: number;
    color: string;
    align: CanvasTextAlign;
    maxLines: number;
    family: string;
  }
) {
  if (!text.trim()) return options.y;

  let size = options.size;
  let lines: string[] = [];

  for (let attempt = 0; attempt < 8; attempt++) {
    ctx.font = `${options.weight} ${size}px ${options.family}`;
    lines = wrapLines(ctx, text, options.maxWidth);
    if (lines.length <= options.maxLines) break;
    size *= 0.88;
  }

  ctx.fillStyle = options.color;
  ctx.textAlign = options.align;
  ctx.textBaseline = "top";

  const lineHeight = size * 1.15;
  const visible = lines.slice(0, options.maxLines);
  visible.forEach((line, index) => {
    ctx.fillText(line, options.x, options.y + index * lineHeight);
  });

  return options.y + visible.length * lineHeight;
}

function drawContain(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
  align: "center" | "left" = "center"
) {
  const scale = Math.min(w / img.width, h / img.height);
  const dw = img.width * scale;
  const dh = img.height * scale;
  const dx = align === "center" ? x + (w - dw) / 2 : x;
  ctx.drawImage(img, dx, y + (h - dh) / 2, dw, dh);
}

function drawPricePill(
  ctx: CanvasRenderingContext2D,
  text: string,
  anchorX: number,
  align: CanvasTextAlign,
  bottomY: number,
  size: number,
  fill: string,
  textColor: string
) {
  ctx.font = `800 ${size}px ${FONT_TITLE}`;
  const textWidth = ctx.measureText(text).width;
  const padX = size * 0.55;
  const w = textWidth + padX * 2;
  const h = size * 1.5;
  const x = align === "center" ? anchorX - w / 2 : anchorX;
  const y = bottomY - h;

  ctx.fillStyle = fill;
  roundRectPath(ctx, x, y, w, h, h / 2);
  ctx.fill();

  ctx.fillStyle = textColor;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, x + w / 2, y + h / 2);

  return y;
}

function drawOldPrice(
  ctx: CanvasRenderingContext2D,
  text: string,
  anchorX: number,
  align: CanvasTextAlign,
  bottomY: number,
  size: number,
  color: string
) {
  ctx.font = `600 ${size}px ${FONT_BODY}`;
  const w = ctx.measureText(text).width;
  const x = align === "center" ? anchorX - w / 2 : anchorX;
  const y = bottomY - size * 1.15;

  ctx.fillStyle = color;
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText(text, x, y);

  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(2, size * 0.08);
  ctx.beginPath();
  ctx.moveTo(x, y + size * 0.55);
  ctx.lineTo(x + w, y + size * 0.55);
  ctx.stroke();
}

function drawAd(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  st: AdStyle,
  data: AdData,
  product: HTMLImageElement | null,
  logo: HTMLImageElement | null,
  placeholder: string
) {
  const landscape = W > H * 1.2;
  const tall = H > W * 1.5;
  const pad = landscape ? H * 0.08 : W * 0.07;
  const accentText = readableOn(st.accent);

  // Arrière-plan
  const background = ctx.createLinearGradient(0, 0, W, H);
  background.addColorStop(0, st.bg1);
  background.addColorStop(1, st.bg2);
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, W, H);

  const gx = landscape ? W * 0.74 : W * 0.5;
  const gy = landscape ? H * 0.5 : H * 0.38;
  const glow = ctx.createRadialGradient(gx, gy, 0, gx, gy, Math.max(W, H) * 0.45);
  glow.addColorStop(0, hexToRgba(st.accent, 0.5));
  glow.addColorStop(1, hexToRgba(st.accent, 0));
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // Zone du produit
  const box = landscape
    ? { x: W * 0.52, y: pad, w: W * 0.44, h: H - pad * 2 }
    : {
        x: pad,
        y: H * (tall ? 0.14 : 0.15),
        w: W - pad * 2,
        h: H * (tall ? 0.42 : 0.36)
      };

  if (product) {
    ctx.save();
    ctx.shadowColor = "rgba(0, 0, 0, 0.45)";
    ctx.shadowBlur = W * 0.04;
    ctx.shadowOffsetY = W * 0.02;
    drawContain(ctx, product, box.x, box.y, box.w, box.h);
    ctx.restore();
  } else {
    ctx.save();
    ctx.setLineDash([W * 0.015, W * 0.015]);
    ctx.lineWidth = Math.max(2, W * 0.004);
    ctx.strokeStyle = hexToRgba(st.muted, 0.7);
    roundRectPath(ctx, box.x, box.y, box.w, box.h, W * 0.03);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = hexToRgba(st.muted, 0.9);
    ctx.font = `600 ${W * 0.035}px ${FONT_BODY}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(placeholder, box.x + box.w / 2, box.y + box.h / 2);
  }

  // Logo
  if (logo) {
    const logoW = landscape ? W * 0.22 : W * 0.28;
    const logoH = landscape ? H * 0.13 : H * (tall ? 0.05 : 0.07);
    drawContain(ctx, logo, pad, pad, logoW, logoH, "left");
  }

  // Badge de promotion
  if (data.promo.trim()) {
    const size = landscape ? H * 0.06 : W * 0.045;
    ctx.font = `800 ${size}px ${FONT_TITLE}`;
    const promoWidth = ctx.measureText(data.promo).width;
    const bw = promoWidth + size * 1.4;
    const bh = size * 1.9;
    const bx = W - pad - bw;
    const by = pad;

    ctx.fillStyle = st.accent;
    roundRectPath(ctx, bx, by, bw, bh, bh / 2);
    ctx.fill();

    ctx.fillStyle = accentText;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(data.promo, bx + bw / 2, by + bh / 2);
  }

  // Textes
  const align: CanvasTextAlign = landscape ? "left" : "center";
  const textX = landscape ? pad : W / 2;
  const maxTextWidth = landscape ? W * 0.5 - pad - W * 0.02 : W - pad * 2;
  const unit = landscape ? H : W;

  let y = landscape ? H * 0.27 : box.y + box.h + H * 0.03;

  y = drawParagraph(ctx, data.name, {
    x: textX,
    y,
    maxWidth: maxTextWidth,
    size: landscape ? H * 0.11 : W * 0.065,
    weight: 800,
    color: st.text,
    align,
    maxLines: 2,
    family: FONT_TITLE
  });

  if (data.slogan.trim()) {
    y += unit * 0.015;
    drawParagraph(ctx, data.slogan, {
      x: textX,
      y,
      maxWidth: maxTextWidth,
      size: landscape ? H * 0.052 : W * 0.036,
      weight: 500,
      color: st.muted,
      align,
      maxLines: landscape ? 2 : 1,
      family: FONT_BODY
    });
  }

  // Prix
  if (data.price.trim()) {
    const size = landscape ? H * 0.12 : W * 0.085;
    const pillTop = drawPricePill(
      ctx,
      data.price,
      textX,
      align,
      H - pad,
      size,
      st.accent,
      accentText
    );

    if (data.oldPrice.trim()) {
      drawOldPrice(
        ctx,
        data.oldPrice,
        textX,
        align,
        pillTop - size * 0.12,
        size * 0.42,
        st.muted
      );
    }
  }
}

function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new window.Image();
    img.onload = () => resolve(img);
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("load"));
    };
    img.src = url;
  });
}

export default function StudioImage() {
  const { t, language } = useI18n();
  const tx = texts[language.code] ?? texts.fr;

  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [format, setFormat] = useState<FormatId>("square");
  const [styleId, setStyleId] = useState<StyleId>("neon");
  const [accent, setAccent] = useState(STYLES.neon.accent);
  const [data, setData] = useState<AdData>(() => ({ ...tx.sample }));
  const [product, setProduct] = useState<HTMLImageElement | null>(null);
  const [logo, setLogo] = useState<HTMLImageElement | null>(null);
  const [message, setMessage] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [fontTick, setFontTick] = useState(0);

  useEffect(() => {
    let active = true;

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (active) setFontTick(value => value + 1);
      });
    }

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const { w, h } = FORMATS[format];
    canvas.width = w;
    canvas.height = h;

    drawAd(
      context,
      w,
      h,
      { ...STYLES[styleId], accent },
      data,
      product,
      logo,
      tx.photoPlaceholder
    );
  }, [format, styleId, accent, data, product, logo, tx.photoPlaceholder, fontTick]);

  function chooseStyle(id: StyleId) {
    setStyleId(id);
    setAccent(STYLES[id].accent);
  }

  function setField(key: keyof AdData, value: string) {
    setData(current => ({ ...current, [key]: value }));
  }

  async function onFile(
    event: ChangeEvent<HTMLInputElement>,
    target: "product" | "logo"
  ) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage({ kind: "error", text: tx.notImage });
      return;
    }

    if (file.size > 15 * 1024 * 1024) {
      setMessage({ kind: "error", text: tx.tooBig });
      return;
    }

    try {
      const image = await loadImage(file);
      if (target === "product") {
        setProduct(image);
      } else {
        setLogo(image);
      }
      setMessage(null);
    } catch {
      setMessage({ kind: "error", text: tx.loadError });
    }
  }

  function exportAd(kind: "png" | "jpeg") {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.toBlob(
      blob => {
        if (!blob) {
          setMessage({ kind: "error", text: tx.exportError });
          return;
        }

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `marstudio-${Date.now()}.${kind === "png" ? "png" : "jpg"}`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 2000);

        setMessage({ kind: "ok", text: tx.exportDone });
      },
      kind === "png" ? "image/png" : "image/jpeg",
      0.92
    );
  }

  const styleIds: StyleId[] = ["neon", "light", "promo", "gold"];
  const formatIds: FormatId[] = ["square", "story", "facebook"];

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

      <section className="si-wrap">
        <div className="si-preview">
          <canvas
            ref={canvasRef}
            className="si-canvas"
            aria-label={tx.previewLabel}
          />

          <div className="si-export">
            <button
              type="button"
              className="button-primary"
              onClick={() => exportAd("png")}
            >
              <Download size={16} /> {tx.exportPng}
            </button>
            <button
              type="button"
              className="si-btn"
              onClick={() => exportAd("jpeg")}
            >
              <Download size={16} /> {tx.exportJpeg}
            </button>
          </div>

          {message && (
            <div className={`si-message si-${message.kind}`} role="status">
              {message.text}
            </div>
          )}
        </div>

        <div className="si-panel">
          <h1>{t.features.imageTitle}</h1>
          <p>{tx.subtitle}</p>

          <div>
            <h2 className="si-label">{tx.format}</h2>
            <div className="si-choices">
              {formatIds.map(id => (
                <button
                  type="button"
                  key={id}
                  className={`si-choice ${format === id ? "si-choice-active" : ""}`}
                  onClick={() => setFormat(id)}
                >
                  {tx.formats[id]}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h2 className="si-label">{tx.style}</h2>
            <div className="si-styles">
              {styleIds.map(id => (
                <button
                  type="button"
                  key={id}
                  className={`si-choice ${styleId === id ? "si-choice-active" : ""}`}
                  onClick={() => chooseStyle(id)}
                >
                  <span
                    className="si-swatch"
                    style={{
                      background: `linear-gradient(135deg, ${STYLES[id].bg1}, ${STYLES[id].bg2})`
                    }}
                  />
                  {tx.styles[id]}
                </button>
              ))}
            </div>
            <label className="si-color">
              {tx.accent}
              <input
                type="color"
                value={accent}
                onChange={event => setAccent(event.target.value)}
              />
            </label>
          </div>

          <div>
            <h2 className="si-label">{tx.images}</h2>
            <div className="si-images">
              <div className="si-upload-row">
                <label className="si-upload">
                  <ImagePlus size={18} />
                  {product ? tx.changePhoto : tx.addPhoto}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={event => onFile(event, "product")}
                  />
                </label>
                {product && (
                  <button
                    type="button"
                    className="si-remove"
                    onClick={() => setProduct(null)}
                  >
                    <X size={14} /> {tx.remove}
                  </button>
                )}
              </div>

              <div className="si-upload-row">
                <label className="si-upload">
                  <ImagePlus size={18} />
                  {logo ? tx.changeLogo : tx.addLogo}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={event => onFile(event, "logo")}
                  />
                </label>
                {logo && (
                  <button
                    type="button"
                    className="si-remove"
                    onClick={() => setLogo(null)}
                  >
                    <X size={14} /> {tx.remove}
                  </button>
                )}
              </div>
            </div>
          </div>

          <div>
            <h2 className="si-label">{tx.details}</h2>
            <div className="si-fields">
              <label>
                {tx.fields.name}
                <input
                  value={data.name}
                  maxLength={80}
                  onChange={event => setField("name", event.target.value)}
                />
              </label>
              <label>
                {tx.fields.price}
                <input
                  value={data.price}
                  maxLength={24}
                  onChange={event => setField("price", event.target.value)}
                />
              </label>
              <label>
                {tx.fields.oldPrice}
                <input
                  value={data.oldPrice}
                  maxLength={24}
                  onChange={event => setField("oldPrice", event.target.value)}
                />
              </label>
              <label>
                {tx.fields.promo}
                <input
                  value={data.promo}
                  maxLength={20}
                  onChange={event => setField("promo", event.target.value)}
                />
              </label>
              <label>
                {tx.fields.slogan}
                <input
                  value={data.slogan}
                  maxLength={80}
                  onChange={event => setField("slogan", event.target.value)}
                />
              </label>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
