import Link from "next/link";
import { getStrings } from "@/data/i18n";
import { ArrowIcon } from "@/components/icons/Icons";

export default function EnglishNotFound() {
  const s = getStrings("en");
  return (
    <main id="main" className="page">
      <div className="wrap nf">
        <b className="ph">404</b>
        <h1>{s.nfTitle}</h1>
        <p>{s.nfText}</p>
        <p style={{ marginTop: 28 }}>
          <Link className="btn btn-pri" href="/en">
            {s.backHome} <ArrowIcon />
          </Link>
        </p>
      </div>
    </main>
  );
}
