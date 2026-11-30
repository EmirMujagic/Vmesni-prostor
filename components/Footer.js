import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div>© {new Date().getFullYear()} Vmesni prostor · Psihološko svetovanje</div>
        <div className="footer-legal">
          <Link href="/politika-zasebnosti-in-piskotki">Politika zasebnosti in piškotki</Link>
          <Link href="/pravno-obvestilo">Pravno obvestilo</Link>
        </div>
        <div>Slovenija</div>
      </div>
    </footer>
  );
}
