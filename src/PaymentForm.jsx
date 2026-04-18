import { useState } from "react";

function CardNumberInput({ value, onChange, error }) {
  return (
    <input
      value={value}
      onChange={onChange}
      placeholder="Номер карты"
      className={error ? "error" : ""}
    />
  );
}

function ExpiryDateInput({ value, onChange, error }) {
  return (
    <input
      value={value}
      onChange={onChange}
      placeholder="MM/YY"
      className={error ? "error" : ""}
    />
  );
}

function CVCInput({ value, onChange, error }) {
  return (
    <input
      value={value}
      onChange={onChange}
      placeholder="CVC"
      className={error ? "error" : ""}
    />
  );
}

export default function PaymentForm() {
  const [data, setData] = useState({ card: "", expiry: "", cvc: "" });
  const [submitted, setSubmitted] = useState(false);
  function changeData(field, e) {
    setData((data) => ({
      ...data,
      [field]: e.target.value,
    }));
  }
  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    if (!data.card || !data.expiry || !data.cvc) return;
    alert(`Данные карты: ${data.card}, ${data.expiry}, ${data.cvc}`);
  }
  return (
    <form onSubmit={handleSubmit}>
      <CardNumberInput
        value={data.card}
        onChange={(e) => changeData("card", e)}
        error={submitted && !data.card}
      />
      <ExpiryDateInput
        value={data.expiry}
        onChange={(e) => changeData("expiry", e)}
        error={submitted && !data.expiry}
      />
      <CVCInput
        value={data.cvc}
        onChange={(e) => changeData("cvc", e)}
        error={submitted && !data.cvc}
      />
      <button type="submit">Оплатить</button>
    </form>
  );
}
