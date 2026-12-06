"use client";

import { useState } from "react";

export default function NowyWpisPage() {
  const [blad, setBlad] = useState("");
  const [zapisano, setZapisano] = useState(false);
  const [zapisuje, setZapisuje] = useState(false);

  async function obsluzWyslanie(event) {
    event.preventDefault();
    setBlad("");
    setZapisano(false);
    setZapisuje(true);

    const formularz = event.currentTarget;
    const formularzDane = new FormData(formularz);

    const wpis = {
      nazwa: formularzDane.get("nazwa"),
      data: formularzDane.get("data"),
      przebieg: Number(formularzDane.get("przebieg")),
      koszt: Number(formularzDane.get("koszt")),
      opis: formularzDane.get("opis"),
    };

    try {
      const odpowiedz = await fetch("/api/wpisy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(wpis),
      });

      const wynik = await odpowiedz.json();

      if (!odpowiedz.ok) {
        throw new Error(wynik.blad || "Nie udało się zapisać wpisu.");
      }

      formularz.reset();
      setZapisano(true);
    } catch (error) {
      setBlad(error.message);
    } finally {
      setZapisuje(false);
    }
  }

  return (
    <main className="min-vh-100 bg-light text-dark">
      <nav className="navbar navbar-dark bg-dark">
        <div className="container">
          <a className="navbar-brand fw-bold" href="/">
            AutoSerwis
          </a>
          <a className="btn btn-outline-light" href="/wpisy">
            Powrót do historii
          </a>
        </div>
      </nav>

      <section className="container py-5">
        <div className="card border-0 shadow-sm mx-auto" style={{ maxWidth: "700px" }}>
          <div className="card-body p-4 p-md-5">
            <h1 className="h2 fw-bold mb-4">Dodaj wpis serwisowy</h1>

            <form onSubmit={obsluzWyslanie}>
              <div className="mb-3">
                <label className="form-label" htmlFor="nazwa">
                  Naprawa lub przegląd
                </label>
                <input
                  className="form-control"
                  id="nazwa"
                  name="nazwa"
                  maxLength="100"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label" htmlFor="data">
                  Data
                </label>
                <input
                  className="form-control"
                  id="data"
                  name="data"
                  type="date"
                  required
                />
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label" htmlFor="przebieg">
                    Przebieg w km
                  </label>
                  <input
                    className="form-control"
                    id="przebieg"
                    name="przebieg"
                    type="number"
                    min="0"
                    step="1"
                    required
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label" htmlFor="koszt">
                    Koszt w zł
                  </label>
                  <input
                    className="form-control"
                    id="koszt"
                    name="koszt"
                    type="number"
                    min="0"
                    step="0.01"
                    required
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="form-label" htmlFor="opis">
                  Opis
                </label>
                <textarea
                  className="form-control"
                  id="opis"
                  name="opis"
                  rows="4"
                  maxLength="1000"
                />
              </div>

              {blad && <div className="alert alert-danger">{blad}</div>}
              {zapisano && (
                <div className="alert alert-success">
                  Wpis został zapisany w bazie danych.
                </div>
              )}

              <button className="btn btn-primary" type="submit" disabled={zapisuje}>
                {zapisuje ? "Zapisuję..." : "Zapisz wpis"}
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}