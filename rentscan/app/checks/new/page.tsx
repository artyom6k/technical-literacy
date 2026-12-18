import Image from "next/image";
import CheckDraft from "@/components/checks/check-draft";

export const metadata = { title: "Новая проверка — RentScan" };

export default function NewCheckPage() {
  return (
    <div className="draft-page">
      <header>
        <div className="shell">
          <Image src="/logo.svg" alt="RentScan" width={160} height={52} unoptimized />
        </div>
      </header>
      <main><CheckDraft /></main>
      <footer>
        <div className="shell"><strong>RentScan</strong><span>ИИ — помощник, а не юрист.</span></div>
      </footer>
    </div>
  );
}
