"use client";

import { useEffect, useState } from "react";
import { ArrowUp, Check, Image as ImageIcon, Paperclip } from "lucide-react";

const createRequest = "Fais-moi une infographie sur les cinq nouveautés de Nano Banana 3, le modèle d’images de Google.";
const shareRequest = "Partage-moi ça sur LinkedIn, Instagram et Facebook avec Hybana.";
const mark = "/demo/proof/claude.svg";

function TypedRequest({ text, playing }: { text: string; playing: boolean }) {
  const [length, setLength] = useState(0);
  useEffect(() => {
    if (!playing || length >= text.length) return;
    const timer = window.setTimeout(() => setLength(length + 1), 27);
    return () => window.clearTimeout(timer);
  }, [text, playing, length]);
  return <span>{text.slice(0, length)}<i className="conversation-caret" /></span>;
}

export default function ClaudeConversation({ beat, playing, infographic }: { beat: number; playing: boolean; infographic: string }) {
  const composing = beat === 0 || beat === 2;
  return <div className="claude-demo" data-phase={beat}>
    <p className="sr-only">Démonstration. Dans Claude, l’utilisateur demande une infographie sur Nano Banana 3. Claude affiche le visuel, puis l’utilisateur demande son partage sur LinkedIn, Instagram et Facebook via Hybana. Hybana confirme la publication sur les trois réseaux.</p>
    <div aria-hidden="true">
      <div className="conversation-bar"><img src={mark} width="22" height="22" alt="" /><b>Claude</b><span>Démo</span></div>
      <div className="conversation-stage">
        {beat === 0 ? <div className="conversation-welcome">
          <img src={mark} width="36" height="36" alt="" />
          <span>Que veux-tu créer aujourd’hui&nbsp;?</span>
        </div> : <div className="conversation-result">
          <div className="conversation-thread">
            <p className="conversation-bubble">{createRequest}</p>
            <div className="conversation-answer">
              <img src={mark} width="18" height="18" alt="" />
              <p>Voici les cinq nouveautés de Nano Banana 3 en une image.</p>
            </div>
          </div>
          <figure className="conversation-art">
            <img className="conversation-infographic" src={infographic} alt="" width="800" height="1000" loading="lazy" />
            <figcaption><ImageIcon /> Nano Banana 3.png</figcaption>
          </figure>
        </div>}
      </div>
      <div className="conversation-footer">
        {beat === 3 ? <div className="conversation-handoff">
          <p className="conversation-bubble conversation-share">{shareRequest}</p>
          <div className="conversation-published">
            <img src="/logo.png" width="24" height="24" alt="" />
            <span><b>Hybana</b><strong>Publié sur 3 réseaux</strong></span>
            <div className="conversation-networks">
              {["linkedin", "instagram", "facebook"].map(network =>
                <img key={network} src={`/demo/hero/networks/${network}.png`} width="22" height="22" alt="" />
              )}
            </div>
            <Check />
          </div>
        </div> : <div className="conversation-composer">
          <div className="conversation-input">{composing
            ? <TypedRequest key={beat} text={beat === 0 ? createRequest : shareRequest} playing={playing} />
            : <span className="conversation-placeholder">Répondre à Claude…</span>}</div>
          <div className="conversation-tools"><Paperclip /><span className="conversation-send"><ArrowUp /></span></div>
        </div>}
      </div>
    </div>
  </div>;
}
