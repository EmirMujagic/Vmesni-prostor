import PageHeroAccent from "../../components/PageHeroAccent";
import ContactForm from "../../components/ContactForm";

export const metadata = {
  title: "Kontakt — psihološko svetovanje za starše in mladostnike | Vmesni prostor",
  description:
    "Kontaktirajte me za psihološko svetovanje za starše ali mladostnike. Začnimo s kratkim, brezplačnim pogovorom.",
};

export default function KontaktPage() {
  return (
    <section>
      <div className="wrap">
        <div className="ask-section-grid">
          <div className="ask-form-col">
            <div className="section-head">
              <span className="eyebrow">Kontakt</span>
              <h2>Pošlji sporočilo</h2>
            </div>
            <ContactForm />
          </div>
          <div className="contact-box">
            <PageHeroAccent />
            <div>
              <span className="eyebrow on-dusk">Kontakt</span>
              <h2>Začnimo s kratkim, brezplačnim pogovorom.</h2>
              <p>
                Napišite nekaj besed o tem, kaj vas trenutno skrbi, odgovorim osebno, brez avtomatiziranih predlog.
                Tu lahko povpraša za psihološko svetovanje tako starš kot mladostnik.
              </p>
              <div className="contact-details">
                <a href="mailto:vmesniprostor@gmail.com">vmesniprostor@gmail.com</a>
              </div>
            </div>
          </div>
        </div>

        <div className="emergency-help">
          <h3>Nujna pomoč</h3>
          <p>Ta stran ne nadomešča nujne pomoči. Če gre za akutno stisko, samopoškodovanje ali ogroženost:</p>
          <ul>
            <li><strong>112</strong> — nujna medicinska pomoč</li>
            <li><strong>116 111</strong> — TOM telefon za otroke in mladostnike (vsak dan 12.–20. ure)</li>
            <li><strong>01 520 99 00</strong> — Klic v duševni stiski (19.–7. ure)</li>
            <li><strong>116 123</strong> — Zaupni telefon Samarijan (24 ur)</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
