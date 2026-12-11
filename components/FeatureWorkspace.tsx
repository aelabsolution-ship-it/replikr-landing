import type { CSSProperties, ReactNode } from "react";
import { Check, FileSpreadsheet, Link2, NotebookPen } from "lucide-react";

const covers = [
  ["10tipsclaude", "10 fonctions cachées de Claude"],
  ["proteger-ses-donnees-ia", "Protéger ses données en utilisant l’IA"],
  ["guide-nano-banana-3", "Bien utiliser Nano Banana 3"],
];
const contacts = [
  ["Léa", "lea@example.org", "LinkedIn", "Claude"],
  ["Sam", "sam@example.org", "YouTube", "Ollama"],
  ["Alix", "alix@example.org", "Instagram", "Nano Banana"],
  ["Noé", "noe@example.org", "LinkedIn", "Ollama"],
];
const contracts = [
  ["nordvpn", "NordVPN", "En discussion", "2 000 €"],
  ["holy", "HOLY", "Signé", "1 500 €"],
  ["higgsfield", "Higgsfield", "Livré", "2 000 €"],
  ["hostinger", "Hostinger", "Payé", "1 800 €"],
];

function Scene({title, description, children}:{title:string;description:string;children:ReactNode}) {
  return <article className="fw-scene">
    <h3>{title}</h3>
    <p>{description}</p>
    <div className="fw-stage">{children}</div>
  </article>;
}

function Notebook() {
  return <div className="fw-paper">
    <div className="fw-paper-head"><NotebookPen aria-hidden="true"/>Idées de tournage</div>
    <strong>Mon IA sans Wi-Fi</strong>
    <div className="fw-note-lines">
      <span>Couper le Wi-Fi avant le test.</span>
      <span>Filmer la réponse dans le train.</span>
    </div>
    <div className="fw-related"><Link2 aria-hidden="true"/>Une IA gratuite sur mon PC</div>
  </div>;
}

function Spreadsheet() {
  return <figure className="fw-sheet">
    <figcaption><FileSpreadsheet aria-hidden="true"/>Contacts</figcaption>
    <table aria-label="Exemple d’export des contacts">
      <thead><tr><th scope="col">Prénom</th><th scope="col" className="fw-email">E-mail</th><th scope="col">Source</th><th scope="col" className="fw-guide-col">Guide</th></tr></thead>
      <tbody>{contacts.map(([name,email,source,guide],i)=><tr key={email} style={{"--row":i} as CSSProperties}>
        <th scope="row">{name}</th><td className="fw-email">{email}</td><td>{source}</td><td className="fw-guide-col">{guide}</td>
      </tr>)}</tbody>
    </table>
  </figure>;
}

export default function FeatureWorkspace() {
  return <section id="fonctionnalites" className="landing-extras" aria-labelledby="extras-title">
    <div className="oi-wide">
      <h2 id="extras-title">Les autres fonctionnalités</h2>
      <div className="fw-grid">
        <Scene title="Carnet de tournage" description="Note tes idées et relie les vidéos qui vont ensemble.">
          <Notebook/>
        </Scene>
        <Scene title="Ressources et prospects" description="Stocke tes guides et récupère les e-mails des personnes qui les demandent.">
          <div className="fw-books">{covers.map(([id,title],i)=><img key={id} src={"/demo/resources/"+id+".webp"} alt={title} width="660" height="865" loading="lazy" style={{"--book":i} as CSSProperties}/>)}</div>
        </Scene>
        <Scene title="Export des contacts" description="Retrouve tes prospects, leur réseau et le guide demandé dans un tableur.">
          <Spreadsheet/>
        </Scene>
        <Scene title="Partenariats" description="Suis le montant et l’avancement de chaque contrat.">
          <figure className="fw-contracts"><figcaption>Exemples de contrats</figcaption>
            {contracts.map(([id,name,status,amount])=><div key={id} className="fw-deal">
              <img src={"/demo/partners/"+id+".png"} width="26" height="26" alt="" loading="lazy"/>
              <b>{name}</b><span className="fw-phase">{status==="Payé"&&<Check aria-hidden="true"/>}{status}</span><strong>{amount}</strong>
            </div>)}
          </figure>
        </Scene>
      </div>
    </div>
  </section>;
}
