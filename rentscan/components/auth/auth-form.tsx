"use client";

import { useLayoutEffect, useRef, useState, type FormEvent } from "react";

export default function AuthForm() {
  const email = useRef<HTMLInputElement>(null);
  const password = useRef<HTMLInputElement>(null);
  const [register, setRegister] = useState(false);
  const [visible, setVisible] = useState(false);
  const [errors, setErrors] = useState({ email: "", password: "" });
  const [notice, setNotice] = useState("");

  // Next.js может оставить предыдущий маршрут смонтированным.
  useLayoutEffect(() => {
    const field = password.current!;
    const clear = () => { field.value = ""; };
    window.addEventListener("pagehide", clear);
    return () => {
      clear();
      window.removeEventListener("pagehide", clear);
    };
  }, []);

  function switchMode() {
    password.current!.value = "";
    setVisible(false);
    setRegister(!register);
    setErrors({ email: "", password: "" });
    setNotice("");
    email.current?.focus();
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const address = email.current!;
    const secret = password.current!;
    const next = {
      email: !address.value.trim() ? "Введите электронную почту."
        : address.validity.typeMismatch ? "Введите адрес в формате name@example.com." : "",
      password: secret.value.trim() ? "" : "Введите пароль.",
    };
    setErrors(next);
    if (next.email || next.password) {
      (next.email ? address : secret).focus();
      return;
    }
    secret.value = "";
    setVisible(false);
    setNotice(register ? "Регистрация пока недоступна. Аккаунт не создан." : "Вход пока недоступен. Данные не отправлены.");
  }

  return (
    <form className="auth-card" noValidate autoComplete="off" onSubmit={submit}
      aria-labelledby="auth-title" aria-describedby="auth-notice" onInput={() => setNotice("")}>
      <h1 id="auth-title">{register ? "Регистрация в RentScan" : "Вход в RentScan"}</h1>
      <p className="auth-description">
        {register ? "После регистрации вы сможете сохранять проверки в своём аккаунте."
          : "После входа вы сможете проверять фрагменты договора и сохранять результаты."}
      </p>
      <label htmlFor="email">Электронная почта</label>
      <input ref={email} type="email" id="email" required autoComplete="off" placeholder="name@example.com"
        aria-invalid={!!errors.email} aria-describedby="email-error"
        onChange={() => setErrors({ ...errors, email: "" })} />
      <p role="alert" id="email-error">{errors.email}</p>
      <label htmlFor="password">Пароль</label>
      <div className="password-field">
        <input ref={password} id="password" type={visible ? "text" : "password"}
          required autoComplete="off" spellCheck={false} autoCapitalize="none" placeholder="Введите пароль"
          aria-invalid={!!errors.password} aria-describedby="password-error auth-notice"
          onChange={() => setErrors({ ...errors, password: "" })} />
        <button type="button" className="reveal" aria-controls="password"
          aria-label={visible ? "Скрыть пароль" : "Показать пароль"} onClick={() => setVisible(!visible)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M2 12Q12 -4 22 12Q12 28 2 12Z" />
            <circle cx="12" cy="12" r="3" />
            {visible && <path d="M3 3L21 21" />}
          </svg>
        </button>
      </div>
      <p role="alert" id="password-error">{errors.password}</p>
      <button className="auth-submit" type="submit">{register ? "Зарегистрироваться" : "Войти"}</button>
      <p role="status">{notice}</p>
      <div className="mode-switch">
        {register ? "Уже есть аккаунт?" : "Нет аккаунта?"}
        <button type="button" onClick={switchMode}>{register ? "Войти" : "Зарегистрироваться"}</button>
      </div>
    </form>
  );
}
