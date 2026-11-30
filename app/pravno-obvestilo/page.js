import PageHeroAccent from "../../components/PageHeroAccent";

export const metadata = {
  title: "Pravno obvestilo — Vmesni prostor",
  description: "Pravne informacije o vsebini in uporabi spletne strani Vmesni prostor.",
};

export default function LegalNoticePage() {
  return (
    <>
      <div className="page-hero">
        <PageHeroAccent />
        <div className="wrap">
          <span className="eyebrow on-dusk">Pravno</span>
          <h1>Pravno obvestilo</h1>
        </div>
      </div>

      <section>
        <div className="wrap legal-content">
          <h2>O ponudnici</h2>
          <p>
            Spletno stran Vmesni prostor vodi Kristina Cvetković, mag. psihologije. Za vsa vprašanja me
            lahko kontaktirate na <a href="mailto:vmesniprostor@gmail.com">vmesniprostor@gmail.com</a>.
          </p>

          <h2>Narava vsebine</h2>
          <p>
            Vsebina te strani (prevajalnik vedenja, objavljeni odgovori, splošni nasveti) je informativne
            narave in temelji na strokovnem psihološkem znanju. Ne predstavlja nadomestila za
            psihoterapijo, psihiatrično obravnavo ali drugo individualno strokovno pomoč.
          </p>

          <h2>Nujna pomoč</h2>
          <p>
            Ta stran ne nadomešča nujne pomoči. Če gre za akutno stisko, samopoškodovanje ali ogroženost,
            pokličite 112 (nujna medicinska pomoč), TOM telefon za otroke in mladostnike (116 111) ali
            Klic v duševni stiski (01 520 99 00).
          </p>

          <h2>Omejitev odgovornosti</h2>
          <p>
            Čeprav si prizadevam, da so vsi zapisi strokovno utemeljeni in skrbno pripravljeni, ne morem
            prevzeti odgovornosti za odločitve, sprejete izključno na podlagi splošnih zapisov na tej
            strani, brez individualne obravnave.
          </p>

          <h2>Avtorske pravice</h2>
          <p>
            Vsa besedila, ilustracije in druga vsebina na tej strani so avtorsko zaščiteni. Brez
            predhodnega pisnega dovoljenja jih ni dovoljeno razmnoževati ali objavljati drugje.
          </p>

          <p className="legal-note">Zadnja posodobitev: november 2026.</p>
        </div>
      </section>
    </>
  );
}
