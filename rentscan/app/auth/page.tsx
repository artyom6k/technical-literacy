import AuthForm from "@/components/auth/auth-form";
import SiteHeader from "@/components/layout/site-header";
import SiteFooter from "@/components/layout/site-footer";

export const metadata = { title: "Вход и регистрация — RentScan" };

export default function AuthPage() {
  return (
    <div className="site auth-page">
      <SiteHeader auth />
      <main>
        <AuthForm />
        <p id="auth-notice">Авторизация ещё не подключена. Не вводите настоящий пароль.</p>
      </main>
      <SiteFooter />
    </div>
  );
}
