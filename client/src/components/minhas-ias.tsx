// 🧠 Minhas IAs (24/12): uma LISTA de chaves com o nome que você der (Ollama, Claude, OpenRouter, Groq…).
// Escolher uma no menu de modelo = usar ela como "chave própria" (custom_api_key / url / modelo).
// Fica só neste aparelho (localStorage). Nunca vai para backup/GitHub.
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { detectarChave } from "@shared/modelos-ia";

export type MinhaIA = { nome: string; chave: string; url: string; modelo: string };
const K = "sk_minhas_ias";

export function lerIAs(): MinhaIA[] {
  try { const l = JSON.parse(localStorage.getItem(K) || "[]"); return Array.isArray(l) ? l : []; } catch { return []; }
}
function gravarIAs(l: MinhaIA[]) { try { localStorage.setItem(K, JSON.stringify(l)); } catch {} }
export function iaAtivaNome(): string { try { return localStorage.getItem("sk_ia_ativa") || ""; } catch { return ""; } }
export function usarIA(ia: MinhaIA) {
  localStorage.setItem("custom_api_key", ia.chave);
  localStorage.setItem("custom_api_url", ia.url);
  localStorage.setItem("custom_api_model", ia.modelo);
  localStorage.setItem("sk_ia_ativa", ia.nome);
}
const mascarar = (c: string) => (c === "ollama" ? "🦙 no aparelho" : c.length > 12 ? c.slice(0, 6) + "…" + c.slice(-4) : "••••");

export function MinhasIAsDialog({ open, onOpenChange, onUsar }: { open: boolean; onOpenChange: (v: boolean) => void; onUsar: (ia: MinhaIA) => void }) {
  const [lista, setLista] = useState<MinhaIA[]>(() => lerIAs());
  const [f, setF] = useState<MinhaIA>({ nome: "", chave: "", url: "", modelo: "" });
  const [editando, setEditando] = useState<number>(-1);
  const salvar = (l: MinhaIA[]) => { setLista(l); gravarIAs(l); };
  const aoColarChave = (chave: string) => {
    const p = detectarChave(chave.trim());
    setF((x) => ({ ...x, chave, nome: x.nome || (p ? p.nome.replace(/^[^\wÀ-ú]+/, "").trim() : ""), url: x.url || (p ? p.url : ""), modelo: x.modelo || (p ? p.modelo : "") }));
  };
  const guardar = () => {
    const ia = { nome: f.nome.trim() || "Minha IA", chave: f.chave.trim(), url: f.url.trim(), modelo: f.modelo.trim() };
    if (!ia.chave || !ia.url || !ia.modelo) return;
    const l = [...lista]; if (editando >= 0) l[editando] = ia; else l.push(ia);
    salvar(l); setF({ nome: "", chave: "", url: "", modelo: "" }); setEditando(-1);
  };
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader><DialogTitle>🧠 Minhas IAs</DialogTitle></DialogHeader>
        <p className="text-xs text-muted-foreground">Cole a chave: o nome, o endereço e o modelo se preenchem sozinhos (dá para mudar). Para o Ollama, escreva <b>ollama</b> no lugar da chave. Ficam só neste aparelho.</p>
        <div className="space-y-2">
          {lista.length === 0 && <p className="text-sm text-muted-foreground">Nenhuma ainda.</p>}
          {lista.map((ia, i) => (
            <div key={i} className="flex items-center gap-2 border rounded-md p-2">
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate">{ia.nome}</div>
                <div className="text-[11px] text-muted-foreground truncate">{ia.modelo} · {mascarar(ia.chave)}</div>
              </div>
              <Button size="sm" onClick={() => { usarIA(ia); onUsar(ia); onOpenChange(false); }} data-testid={"button-usar-ia-" + i}>Usar</Button>
              <Button size="sm" variant="outline" onClick={() => { setF(ia); setEditando(i); }}>✏️</Button>
              <Button size="sm" variant="outline" onClick={() => { if (confirm("Tirar \"" + ia.nome + "\" da lista?")) salvar(lista.filter((_, j) => j !== i)); }}>🗑</Button>
            </div>
          ))}
        </div>
        <div className="border-t pt-3 space-y-2">
          <div className="text-sm font-medium">{editando >= 0 ? "✏️ Editar" : "➕ Adicionar"}</div>
          <Input type="password" placeholder="Chave (AIza…, sk-ant-…, sk-or-…, gsk_… ou ollama)" value={f.chave} onChange={(e) => aoColarChave(e.target.value)} autoComplete="off" data-testid="input-ia-chave" />
          <Input placeholder="Nome (ex.: Claude econômico)" value={f.nome} onChange={(e) => setF({ ...f, nome: e.target.value })} data-testid="input-ia-nome" />
          <Input placeholder="Endereço (https://…/v1)" value={f.url} onChange={(e) => setF({ ...f, url: e.target.value })} />
          <Input placeholder="Modelo (ex.: claude-haiku-4-5)" value={f.modelo} onChange={(e) => setF({ ...f, modelo: e.target.value })} />
          <div className="flex gap-2">
            <Button onClick={guardar} disabled={!f.chave.trim() || !f.url.trim() || !f.modelo.trim()} data-testid="button-ia-guardar">{editando >= 0 ? "Salvar" : "Adicionar"}</Button>
            {editando >= 0 && <Button variant="outline" onClick={() => { setF({ nome: "", chave: "", url: "", modelo: "" }); setEditando(-1); }}>Cancelar</Button>}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
