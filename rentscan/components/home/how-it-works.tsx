const steps = [
  ["Войдите в аккаунт", "После входа вы сможете сохранять проверки."],
  ["Добавьте фрагмент", "Введите пункт договора, который хотите понять."],
  ["Получите объяснение", "ИИ изложит смысл пункта простым языком."],
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" tabIndex={-1} aria-labelledby="steps-title">
      <h2 id="steps-title">Как будет работать RentScan</h2>
      <ol>
        {steps.map(([title, description], index) => (
          <li key={title}>
            <h3><span aria-hidden="true">0{index + 1}</span>{title}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
