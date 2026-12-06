"use client";

import { useEffect, useState } from "react";

export default function WpisyPage() {
  const [wpisy, setWpisy] = useState([]);
  const [ladowanie, setLadowanie] = useState(true);
  const [blad, setBlad] = useState("");

  useEffect(() => {
    async function pobierzWpisy() {
      try {
        const odpowiedz = await fetch("/api/wpisy");

        if (!odpowiedz.ok) {
          throw new Error("Nie udało się pobrać wpisów.");
        }

        const dane = await odpowiedz.json();
        setWpisy(dane);
      } catch (error) {
        setBlad(error.message);
      } finally {
        setLadowanie(false);
      }
    }

    pobierzWpisy();
  }, []);

  return (
    <main className="min-vh-100 bg-light text-dark">
      <nav className="navbar navbar-dark bg-dark">
        <div className="container">
          <a className="navbar-brand fw-bold" href="/">
            AutoSerwis
          </a>
          <a className="btn btn-outline-light" href="/">
            Strona główna
          </a>
        </div>
      </nav>

      <section className="container py-5">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
          <div>
            <h1 className="fw-bold">Historia serwisowa</h1>
            <p className="text-secondary mb-0">
              Lista napraw i przeglądów samochodu.
            </p>
          </div>
          <a className="btn btn-primary" href="/wpisy/nowy">
            + Dodaj wpis
          </a>
        </div>

        {ladowanie && <p>Ładowanie wpisów...</p>}

        {blad && <div className="alert alert-danger">{blad}</div>}

        {!ladowanie && !blad && wpisy.length === 0 && (
          <div className="alert alert-info">
            Nie ma jeszcze żadnych wpisów. Dodaj pierwszy wpis serwisowy.
          </div>
        )}

        {!ladowanie && !blad && wpisy.length > 0 && (
          <div className="card border-0 shadow-sm">
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Naprawa lub przegląd</th>
                    <th>Data</th>
                    <th>Przebieg</th>
                    <th>Koszt</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {wpisy.map((wpis) => (
                    <tr key={wpis.id}>
                      <td className="fw-semibold">{wpis.nazwa}</td>
                      <td>
                        {new Date(`${wpis.data}T00:00:00`).toLocaleDateString(
                          "pl-PL"
                        )}
                      </td>
                      <td>
                        {Number(wpis.przebieg).toLocaleString("pl-PL")} km
                      </td>
                      <td>
                        {new Intl.NumberFormat("pl-PL", {
                          style: "currency",
                          currency: "PLN",
                        }).format(wpis.koszt)}
                      </td>
                      <td>
                        <a
                          className="btn btn-sm btn-outline-primary"
                          href={`/wpisy/${wpis.id}`}
                        >
                          Szczegóły
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}