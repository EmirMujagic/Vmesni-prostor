import PageHeroAccent from "../../components/PageHeroAccent";

export const metadata = {
  title: "Politika zasebnosti in piškotki — Vmesni prostor",
  description: "Kako Vmesni prostor obravnava osebne podatke in piškotke.",
};

export default function PrivacyPage() {
  return (
    <>
      <div className="page-hero">
        <PageHeroAccent />
        <div className="wrap">
          <span className="eyebrow on-dusk">Pravno</span>
          <h1>Politika zasebnosti in piškotki</h1>
        </div>
      </div>

      <section>
        <div className="wrap legal-content">
          <p>
            Upravljavka osebnih podatkov na tej spletni strani je Kristina Cvetković, mag. psihologije
            (Vmesni prostor). Za vsa vprašanja v zvezi z zasebnostjo me lahko kontaktirate na{" "}
            <a href="mailto:vmesniprostor@gmail.com">vmesniprostor@gmail.com</a>.
          </p>

          <h2>Kateri podatki se zbirajo</h2>
          <p>
            Prek obrazca za vprašanja zbiram ime, email naslov in vsebino vprašanja, ki ga oddate. Email
            naslov uporabim izključno za morebiten osebni odgovor in ni nikoli javno objavljen. Če
            vprašanje objavim javno na strani Blog, to storim brez navedbe vašega imena ali drugih
            podatkov, po katerih bi vas bilo mogoče prepoznati.
          </p>

          <h2>Namen obdelave</h2>
          <p>
            Podatke, ki jih posredujete prek obrazca, uporabljam izključno za namen odgovarjanja na vaše
            vprašanje oziroma za komunikacijo v zvezi z dogovorjenim svetovanjem. Podatkov ne
            posredujem tretjim osebam in jih ne uporabljam za trženjske namene.
          </p>

          <h2>Piškotki</h2>
          <p>
            Ta stran trenutno ne uporablja piškotkov za sledenje ali analitiko obiskovalcev. Stran gosti
            Vercel, ki lahko za delovanje storitve obdeluje osnovne tehnične podatke (npr. IP naslov)
            zaradi zagotavljanja varnosti in stabilnosti strežnika.
          </p>

          <h2>Vaše pravice</h2>
          <p>
            V skladu s Splošno uredbo o varstvu podatkov (GDPR) imate pravico do dostopa, popravka ali
            izbrisa svojih osebnih podatkov, ki jih hranim. Za uveljavljanje teh pravic me kontaktirajte
            na zgornji email naslov.
          </p>

          <h2>Hramba podatkov</h2>
          <p>
            Sporočila, poslana prek obrazca za vprašanja, hranim le toliko časa, kolikor je potrebno za
            odgovor oziroma za namen, za katerega so bila posredovana, nato jih izbrišem.
          </p>

          <p className="legal-note">
            Ta politika zasebnosti se lahko občasno posodobi. Zadnja posodobitev: november 2026.
          </p>
        </div>
      </section>
    </>
  );
}
