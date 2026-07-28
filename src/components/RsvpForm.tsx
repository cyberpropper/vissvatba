import { FormEvent, useState } from "react";
import { wedding } from "../data/wedding";
import { submitRsvp } from "../services/rsvp";

type FormState = {
  fullName: string;
  attendance: "" | "yes" | "no";
  meal: string;
  drinks: string[];
  transfer: "" | "yes" | "no";
  companions: number;
  message: string;
};

const initialState: FormState = {
  fullName: "",
  attendance: "",
  meal: "",
  drinks: [],
  transfer: "",
  companions: 0,
  message: ""
};

export function RsvpForm({ idPrefix }: { idPrefix: string }) {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const attending = form.attendance === "yes";

  function toggleDrink(drink: string) {
    setForm((current) => ({
      ...current,
      drinks: current.drinks.includes(drink)
        ? current.drinks.filter((item) => item !== drink)
        : [...current.drinks, drink]
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const nextErrors: string[] = [];
    if (!form.fullName.trim()) nextErrors.push("Укажите имя и фамилию.");
    if (!form.attendance) nextErrors.push("Выберите, сможете ли вы присутствовать.");
    if (attending && !form.meal) nextErrors.push("Выберите горячее блюдо.");
    if (attending && form.drinks.length === 0) nextErrors.push("Выберите хотя бы один напиток.");
    if (attending && !form.transfer) nextErrors.push("Укажите, нужен ли вам трансфер.");

    setErrors(nextErrors);
    if (nextErrors.length > 0) {
      setStatus("error");
      requestAnimationFrame(() => document.getElementById(`${idPrefix}-errors`)?.focus());
      return;
    }

    setStatus("sending");
    try {
      await submitRsvp({
        fullName: form.fullName.trim(),
        attendance: form.attendance as "yes" | "no",
        meal: attending ? form.meal : "",
        drinks: attending ? form.drinks : [],
        transfer: attending ? (form.transfer as "yes" | "no") : "no",
        companions: attending ? form.companions : 0,
        message: form.message.trim(),
        submittedAt: new Date().toISOString()
      });
      setErrors([]);
      setStatus("success");
    } catch {
      setErrors(["Не удалось сохранить ответ. Попробуйте ещё раз."]);
      setStatus("error");
    }
  }

  return (
    <form className="rsvp-form" onSubmit={handleSubmit} noValidate>
      {errors.length > 0 && (
        <div
          className="rsvp-form__errors"
          id={`${idPrefix}-errors`}
          role="alert"
          tabIndex={-1}
        >
          <strong>Проверьте анкету:</strong>
          <ul>
            {errors.map((error) => <li key={error}>{error}</li>)}
          </ul>
        </div>
      )}

      <div className="rsvp-form__field rsvp-form__field--wide">
        <label htmlFor={`${idPrefix}-name`}>Имя и фамилия *</label>
        <input
          id={`${idPrefix}-name`}
          name="fullName"
          autoComplete="name"
          value={form.fullName}
          onChange={(event) => setForm({ ...form, fullName: event.target.value })}
          aria-required="true"
        />
      </div>

      <fieldset className="rsvp-form__field rsvp-form__field--wide">
        <legend>Сможете ли вы присутствовать? *</legend>
        <div className="rsvp-form__choices">
          <label>
            <input
              type="radio"
              name={`${idPrefix}-attendance`}
              value="yes"
              checked={form.attendance === "yes"}
              onChange={() => setForm({ ...form, attendance: "yes" })}
            />
            <span>Да, буду</span>
          </label>
          <label>
            <input
              type="radio"
              name={`${idPrefix}-attendance`}
              value="no"
              checked={form.attendance === "no"}
              onChange={() => setForm({ ...form, attendance: "no" })}
            />
            <span>К сожалению, нет</span>
          </label>
        </div>
      </fieldset>

      {attending && (
        <>
          <div className="rsvp-form__field">
            <label htmlFor={`${idPrefix}-meal`}>Горячее блюдо *</label>
            <select
              id={`${idPrefix}-meal`}
              value={form.meal}
              onChange={(event) => setForm({ ...form, meal: event.target.value })}
              aria-required="true"
            >
              <option value="">Выберите вариант</option>
              {wedding.menu.meals.map((meal) => <option key={meal}>{meal}</option>)}
            </select>
          </div>

          <fieldset className="rsvp-form__field">
            <legend>Напитки *</legend>
            <div className="rsvp-form__checks">
              {wedding.menu.drinks.map((drink) => (
                <label key={drink}>
                  <input
                    type="checkbox"
                    checked={form.drinks.includes(drink)}
                    onChange={() => toggleDrink(drink)}
                  />
                  <span>{drink}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="rsvp-form__field">
            <legend>Нужен трансфер? *</legend>
            <div className="rsvp-form__choices">
              {(["yes", "no"] as const).map((value) => (
                <label key={value}>
                  <input
                    type="radio"
                    name={`${idPrefix}-transfer`}
                    checked={form.transfer === value}
                    onChange={() => setForm({ ...form, transfer: value })}
                  />
                  <span>{value === "yes" ? "Да" : "Нет"}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="rsvp-form__field">
            <label htmlFor={`${idPrefix}-companions`}>Сопровождающие</label>
            <select
              id={`${idPrefix}-companions`}
              value={form.companions}
              onChange={(event) => setForm({ ...form, companions: Number(event.target.value) })}
            >
              {[0, 1, 2, 3, 4].map((amount) => (
                <option key={amount} value={amount}>
                  {amount === 0 ? "Буду один / одна" : amount}
                </option>
              ))}
            </select>
          </div>
        </>
      )}

      <div className="rsvp-form__field rsvp-form__field--wide">
        <label htmlFor={`${idPrefix}-message`}>Пожелание молодожёнам</label>
        <textarea
          id={`${idPrefix}-message`}
          rows={4}
          value={form.message}
          onChange={(event) => setForm({ ...form, message: event.target.value })}
          placeholder="Несколько тёплых слов…"
        />
      </div>

      <div className="rsvp-form__submit rsvp-form__field--wide">
        <button type="submit" disabled={status === "sending" || status === "success"}>
          {status === "sending" ? "Сохраняем…" : status === "success" ? "Ответ сохранён" : "Отправить ответ"}
        </button>
        <p className={`rsvp-form__status rsvp-form__status--${status}`} aria-live="polite">
          {status === "success"
            ? "Спасибо! Ответ сохранён на этом устройстве."
            : `Пожалуйста, ответьте до ${wedding.date.rsvpDeadlineDisplay}.`}
        </p>
      </div>
    </form>
  );
}
