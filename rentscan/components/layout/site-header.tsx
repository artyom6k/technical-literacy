import Image from "next/image";
import Link from "next/link";

export default function SiteHeader({ home = false, auth = false }: { home?: boolean; auth?: boolean }) {
  return (
    <header>
      <div className="shell">
        <Link href="/" aria-label="RentScan — главная">
          <Image src="/logo.svg" alt="RentScan" width={160} height={52} unoptimized />
        </Link>
        {home && (
          <nav>
            <a href="#how-it-works">Как это работает</a>
            <Link className="account-link" href="/auth">Войти</Link>
          </nav>
        )}
        {auth && <Link className="account-link" href="/">← На главную</Link>}
      </div>
    </header>
  );
}
