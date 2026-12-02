import Reveal from "../../components/Reveal";
import PageHeroAccent from "../../components/PageHeroAccent";

export const metadata = {
  title: "Svetovanje za starše in mladostnike — Storitve | Vmesni prostor",
  description:
    "Psihološko svetovanje za starše in svetovanje za mladostnike, od hitrega odgovora do rednega spremljanja. Svetovanje psihologa, prilagojeno vaši situaciji.",
};

const rungs = [
  {
    tag: "Enkratno",
    title: "Kratek posvet",
    text: "45-minutni video pogovor za eno konkretno dilemo, kadar želite razmisliti na glas in dobiti usmeritev.",
    price: "45 €",
    priceNote: "45 min",
  },
  {
    tag: "Redno",
    title: "Spremljanje skozi obdobje",
    text: "3–5 sej za izzive, ki se ne rešijo v enem pogovoru, sprememba vedenja, daljši konflikt, prehodno obdobje.",
    price: "45 €",
    priceNote: "na sejo",
  },
  {
    tag: "Skupinsko",
    title: "Podporna skupina za starše",
    text: "Manjša, redno se sestajajoča skupina staršev, prostor za izmenjavo izkušenj in skupno delo skozi daljše obdobje, pod mojim strokovnim vodstvom.",
    price: "30 €",
    priceNote: "na osebo",
  },
];

const steps = [
  {
    eyebrow: "Pogovor",
    title: "Kratek uvodni klepet",
    text: "Na kratko opišete, s čim se soočate. Brezplačno, brez zaveze, namen je razumeti, ali in kako lahko pomagam.",
  },
  {
    eyebrow: "Presoja",
    title: "Skupaj izberemo pravi korak",
    text: "Glede na situacijo predlagam ustrezno stopnjo, pisen odgovor, kratek posvet ali daljše spremljanje. Kadar gre za nujno stisko, vas usmerim k ustrezni strokovni pomoči.",
  },
  {
    eyebrow: "Delo",
    title: "Dejansko svetovanje",
    text: "Rezervirate termin, plačate preko strani, in dobite konkretno, prilagojeno podporo, ne splošnih nasvetov.",
  },
];

export default function StoritvePage() {
  return (
    <>
      <div className="page-hero">
        <PageHeroAccent />
        <div className="wrap">
          <span className="eyebrow on-dusk">Plačljivo · svetovanje</span>
          <h1>Od hitrega odgovora do rednega spremljanja</h1>
          <p>Ni nujno, da začnete z največjo zavezo. Vsaka stopnja je samostojna, uporabite tisto, ki ustreza vaši trenutni situaciji.</p>
        </div>
      </div>

      <section>
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Kako poteka</span>
            <h2>Preprosto, brez zapletenega postopka</h2>
          </div>
          <div className="process-grid">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 120}>
                <div className="process-step">
                  <span className="eyebrow">{s.eyebrow}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="services-ladder">
            {rungs.map((r, i) => (
              <Reveal key={r.title} delay={i * 120}>
                <div className="rung">
                  <div className="rung-tag">{r.tag}</div>
                  <div>
                    <h3>{r.title}</h3>
                    <p>{r.text}</p>
                  </div>
                  <div className="rung-price">
                    {r.price}
                    <small>{r.priceNote}</small>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <p style={{ marginTop: 24, color: "var(--muted)", fontSize: "0.9rem" }}>
            Mladi do 26. leta starosti imajo 10 % popust.
          </p>
        </div>
      </section>
    </>
  );
}
