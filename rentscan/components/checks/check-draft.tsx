"use client";

import { useEffect, useRef, useState } from "react";

function validate(value: string, limit: number, message: string) {
  const count = Array.from(value).length;
  const error = count > limit ? "Сократите текст до " + limit + " символов."
    : !value.trim() ? message : "";
  return { count, limit, error };
}

type FieldProps = ReturnType<typeof validate> & {
  id: string;
  label: string;
  value: string;
  placeholder: string;
  multiline?: boolean;
  onChange: (value: string) => void;
};

function DraftField({ id, label, count, limit, error, multiline, onChange, ...props }: FieldProps) {
  const Control = multiline ? "textarea" : "input";
  return (
    <div className="draft-field">
      <div className="field-row">
        <label htmlFor={id}>{label}</label>
        <span id={id + "-count"}>{count} / {limit}</span>
      </div>
      <Control {...props} id={id} required aria-invalid={!!error}
        aria-describedby={id + "-count " + id + "-error"}
        onChange={event => onChange(event.target.value)} />
      <div role="alert" id={id + "-error"}>{error}</div>
    </div>
  );
}

export default function CheckDraft() {
  const [title, setTitle] = useState("");
  const [fragment, setFragment] = useState("");
  const [preview, setPreview] = useState(false);
  const [attempted, setAttempted] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const previous = useRef(preview);
  const nameCheck = validate(title, 100, "Введите название проверки.");
  const textCheck = validate(fragment, 10000, "Введите фрагмент договора.");

  useEffect(() => {
    if (previous.current === preview) return;
    previous.current = preview;
    if (preview) heading.current?.focus();
    else document.getElementById("check-title")?.focus();
  }, [preview]);

  return (
    <>
      <h1 tabIndex={-1} ref={heading}>{preview ? "Предпросмотр" : "Новая проверка"}</h1>
      <p className="intro">{preview ? "Проверьте название и текст фрагмента." : "Введите фрагмент договора аренды без персональных данных."}</p>
      {preview ? (
        <section className="draft-card">
          <h2>{title}</h2>
          <div>
            <h3>Фрагмент договора</h3>
            <p className="excerpt">{fragment}</p>
          </div>
          <button type="button" onClick={() => setPreview(false)}>Вернуться к редактированию</button>
        </section>
      ) : (
        <form className="draft-card" noValidate autoComplete="off" onSubmit={event => {
          event.preventDefault();
          setAttempted(true);
          if (nameCheck.error || textCheck.error) {
            document.getElementById(nameCheck.error ? "check-title" : "fragment")?.focus();
            return;
          }
          setPreview(true);
        }}>
          <DraftField {...nameCheck} error={attempted || nameCheck.count > nameCheck.limit ? nameCheck.error : ""} id="check-title" label="Название проверки"
            value={title} onChange={setTitle} placeholder="Например, срок оплаты" />
          <DraftField {...textCheck} error={attempted || textCheck.count > textCheck.limit ? textCheck.error : ""} id="fragment" label="Фрагмент договора" multiline
            value={fragment} onChange={setFragment} placeholder="Вставьте или введите текст пункта договора" />
          <button type="submit">Предпросмотр</button>
        </form>
      )}
      <p className="memory-note">Черновик хранится только до закрытия или обновления страницы.</p>
    </>
  );
}
