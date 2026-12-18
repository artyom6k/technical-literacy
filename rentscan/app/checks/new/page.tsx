import CheckDraft from "@/components/checks/check-draft";
import SiteHeader from "@/components/layout/site-header";
import SiteFooter from "@/components/layout/site-footer";

export const metadata = { title: "Новая проверка — RentScan" };

export default function NewCheckPage() {
  return (
    <div className="site draft-page">
      <SiteHeader />
      <main><CheckDraft /></main>
      <SiteFooter />
    </div>
  );
}
