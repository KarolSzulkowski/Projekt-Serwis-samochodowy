"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function SzczegolyWpisu() {
  const { id } = useParams();
  const router = useRouter();

  const [wpis, setWpis] = useState(null);
  const [formularz, setFormularz] = useState(null);
  const [edycja, setEdycja] = useState(false);
  const [ladowanie, setLadowanie] = useState(true);
  const [zapisuje, setZapisuje] = useState(false);
  const [usuwa, setUsuwa] = useState(false);
  const [blad, setBlad] = useState("");
  const [komunikat, setKomunikat] = useState("");

  useEffect(() => {
    async function pobierzWpis() {
      try {
        const odpowiedz = await fetch(`/api/wpisy/${id}`);
        const dane = await odpowiedz.json();

        if (!odpowiedz.ok) {
          throw new Error(dane.blad || "Nie udało się pobrać wpisu.");
        }

        setWpis(dane);
        setFormularz({
          nazwa: dane.nazwa,
          data: dane.data,
          przebieg: dane.przebieg,
          koszt: dane.koszt,
          opis: dane.opis || "",
        });
      } catch (error) {
        setBlad(error.message);
      } finally {
        setLadowanie(false);
      }
    }

    pobierzWpis();
  }, [id]);

  function zmienPole(event) {
    setFormularz({
      ...formularz,
      [event.target.name]: event.target.value,
    });
  }

  async function zapiszZmiany(event) {
    event.preventDefault();
    setBlad("");
    setKomunikat("");
    setZapisuje(true);

    const daneDoWyslania = {
      ...formularz,
      przebieg: Number(formularz.przebieg),
      koszt: Number(formularz.koszt),
    };

    try {
      const odpowiedz = await fetch(`/api/wpisy/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(daneDoWyslania),
      });

      const dane = await odpowiedz.json();

      if (!odpowiedz.ok) {
        throw new Error(dane.blad || "Nie udało się zapisać zmian.");
      }

      setWpis(dane);
      setFormularz(dane);
      setEdycja(false);
      setKomunikat("Zmiany zostały zapisane.");
    } catch (error) {
      setBlad(error.message);
    } finally {
      setZapisuje(false);
    }
  }

  async function usunWpis() {
    if (!window.confirm("Czy na pewno chcesz usunąć ten wpis?")) {
      return;
    }

    setBlad("");
    setUsuwa(true);

    try {
      const odpowiedz = await fetch(`/api/wpisy/${id}`, {
        method: "DELETE",
      });

      if (!odpowiedz.ok) {
        const dane = await odpowiedz.json();
        throw new Error(dane.blad || "Nie udało się usunąć wpisu.");
      }

      router.push("/wpisy");
    } catch (error) {
      setBlad(error.message);
      setUsuwa(false);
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
        <div
          className="card border-0 shadow-sm mx-auto"
          style={{ maxWidth: "700px" }}
        >
          <div className="card-body p-4 p-md-5">
            {ladowanie && <p>Ładowanie wpisu...</p>}

            {blad && <div className="alert alert-danger">{blad}</div>}

            {komunikat && (
              <div className="alert alert-success">{komunikat}</div>
            )}

            {wpis && formularz && (
              <>
                {edycja ? (
                  <>
                    <h1 className="h2 fw-bold mb-4">Edytuj wpis</h1>

                    <form onSubmit={zapiszZmiany}>
                      <div className="mb-3">
                        <label className="form-label" htmlFor="nazwa">
                          Naprawa lub przegląd
                        </label>
                        <input
                          className="form-control"
                          id="nazwa"
                          name="nazwa"
                          value={formularz.nazwa}
                          onChange={zmienPole}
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
                          value={formularz.data}
                          onChange={zmienPole}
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
                            value={formularz.przebieg}
                            onChange={zmienPole}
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
                            value={formularz.koszt}
                            onChange={zmienPole}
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
                          value={formularz.opis}
                          onChange={zmienPole}
                        />
                      </div>

                      <button
                        className="btn btn-primary me-2"
                        type="submit"
                        disabled={zapisuje}
                      >
                        {zapisuje ? "Zapisuję..." : "Zapisz zmiany"}
                      </button>
                      <button
                        className="btn btn-outline-secondary"
                        type="button"
                        onClick={() => setEdycja(false)}
                      >
                        Anuluj
                      </button>
                    </form>
                  </>
                ) : (
                  <>
                    <span className="badge text-bg-primary mb-3">
                      Wpis serwisowy #{wpis.id}
                    </span>

                    <h1 className="fw-bold">{wpis.nazwa}</h1>
                    <p className="text-secondary">
                      {wpis.opis || "Brak dodatkowego opisu."}
                    </p>

                    <hr />

                    <dl className="row">
                      <dt className="col-sm-4">Data</dt>
                      <dd className="col-sm-8">
                        {new Date(`${wpis.data}T00:00:00`).toLocaleDateString(
                          "pl-PL"
                        )}
                      </dd>

                      <dt className="col-sm-4">Przebieg</dt>
                      <dd className="col-sm-8">
                        {Number(wpis.przebieg).toLocaleString("pl-PL")} km
                      </dd>

                      <dt className="col-sm-4">Koszt</dt>
                      <dd className="col-sm-8">{wpis.koszt} zł</dd>
                    </dl>

                    <button
                      className="btn btn-primary me-2"
                      onClick={() => {
                        setBlad("");
                        setKomunikat("");
                        setEdycja(true);
                      }}
                    >
                      Edytuj
                    </button>

                    <button
                      className="btn btn-outline-danger"
                      onClick={usunWpis}
                      disabled={usuwa}
                    >
                      {usuwa ? "Usuwam..." : "Usuń"}
                    </button>
                  </>
                )}
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}