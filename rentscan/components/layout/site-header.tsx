import Image from "next/image";
import Link from "next/link";

export default function SiteHeader({ home = false }: { home?: boolean }) {
  return (
    <header>
      <div className="shell">
        <Link href="/" aria-label="RentScan — главная">
          <Image src="/logo.svg" alt="RentScan" width={160} height={52} unoptimized />
        </Link>
        {home && <nav><a href="#how-it-works">Как это работает</a></nav>}
      </div>
    </header>
  );
}
