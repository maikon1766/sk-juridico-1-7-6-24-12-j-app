// 🎤 24/12: quando o reconhecimento de voz do navegador NÃO funciona (programa do PC, APK),
// grava pelo microfone e o servidor transcreve com a SUA chave (Groq Whisper grátis, ou Gemini).
let gravador: MediaRecorder | null = null;
let partes: Blob[] = [];
let fluxo: MediaStream | null = null;

export function precisaGravar(erro?: string): boolean {
  const w = window as any;
  if (!(w.SpeechRecognition || w.webkitSpeechRecognition)) return true;
  if (/Electron/.test(navigator.userAgent)) return true; // no programa do PC o reconhecimento do Chrome não liga
  return /network|service-not-allowed|audio-capture|language-not-supported/.test(erro || "");
}
export const estaGravando = () => !!gravador;

export async function comecarGravacao(): Promise<void> {
  fluxo = await navigator.mediaDevices.getUserMedia({ audio: true });
  partes = [];
  gravador = new MediaRecorder(fluxo);
  gravador.ondataavailable = (e) => { if (e.data && e.data.size) partes.push(e.data); };
  gravador.start();
}

export async function pararETranscrever(): Promise<string> {
  const g = gravador; if (!g) return "";
  gravador = null;
  await new Promise<void>((ok) => { g.onstop = () => ok(); try { g.stop(); } catch { ok(); } });
  try { fluxo && fluxo.getTracks().forEach((t) => t.stop()); } catch {}
  const blob = new Blob(partes, { type: g.mimeType || "audio/webm" });
  if (blob.size < 1000) return "";
  const b64: string = await new Promise((ok) => { const f = new FileReader(); f.onload = () => ok(String(f.result).split(",")[1] || ""); f.readAsDataURL(blob); });
  const r = await fetch("/api/transcrever", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ audio: b64, mime: blob.type }) });
  const d: any = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.message || "erro " + r.status);
  return String(d.texto || "").trim();
}
