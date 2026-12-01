"use client";

import { useState } from "react";

const FORM_ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT || "";

export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | ok | err

  async function handleSubmit(e) {
    e.preventDefault();

    if (!FORM_ENDPOINT) {
      setStatus("err");
      return;
    }

    setStatus("sending");
    const form = e.target;
    const data = new FormData(form);

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("ok");
        form.reset();
      } else {
        setStatus("err");
      }
    } catch {
      setStatus("err");
    }
  }

  return (
    <form className="qa-form" onSubmit={handleSubmit}>
      <label htmlFor="c-ime">Ime</label>
      <input type="text" id="c-ime" name="ime" required />

      <label htmlFor="c-email">Email</label>
      <input type="email" id="c-email" name="email" required />

      <label htmlFor="c-sporocilo">Sporočilo</label>
      <textarea id="c-sporocilo" name="sporocilo" required />

      <button type="submit" className="btn-primary" disabled={status === "sending"}>
        {status === "sending" ? "Pošiljam …" : "Pošlji sporočilo"}
      </button>

      {status === "ok" && <p className="form-status ok">Hvala! Sporočilo je bilo poslano.</p>}
      {status === "err" && (
        <p className="form-status err">
          Pošiljanje trenutno ni na voljo, obrazec še ni povezan. Piši direktno na{" "}
          <a href="mailto:vmesniprostor@gmail.com" style={{ textDecoration: "underline" }}>
            vmesniprostor@gmail.com
          </a>
          .
        </p>
      )}
    </form>
  );
}
