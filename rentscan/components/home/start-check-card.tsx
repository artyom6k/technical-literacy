import Link from "next/link";

export default function StartCheckCard() {
  return (
    <section className="start-card" aria-labelledby="start-title">
      <div className="document-icon" aria-hidden="true">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none"
          stroke="currentColor" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
          <path d="M18 4H9a2 2 0 0 0-2 2v20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V11Z" />
          <path d="M18 4v7h7M12 17h8m-8 5h5" />
        </svg>
      </div>
      <h2 id="start-title">Подготовьте фрагмент договора</h2>
      <p>Введите текст пункта договора без персональных данных.</p>
      <Link className="start-link" href="/checks/new">Создать черновик</Link>
      <small>Черновик не сохранится после обновления страницы.</small>
    </section>
  );
}
