export default function Home() {
  return (
    <main className="min-vh-100 bg-light text-dark">
      <nav className="navbar navbar-dark bg-dark">
        <div className="container">
          <a className="navbar-brand fw-bold" href="/">
            AutoSerwis
          </a>
          <span className="navbar-text text-white">
            Rejestr napraw i przeglądów
          </span>
        </div>
      </nav>

      <section className="container py-5">
        <div className="row align-items-center g-4">
          <div className="col-lg-7">
            <p className="text-primary fw-semibold mb-2">
              Twoja historia serwisowa w jednym miejscu
            </p>
            <h1 className="display-5 fw-bold">
              Zadbaj o porządek w naprawach samochodu
            </h1>
            <p className="lead text-secondary mt-3">
              Zapisuj naprawy, przeglądy, przebieg i koszty. Łatwo sprawdzisz,
              co było robione przy samochodzie.
            </p>
            <a className="btn btn-primary btn-lg mt-2" href="#funkcje">
              Poznaj funkcje
            </a>
          </div>

          <div className="col-lg-5">
            <div className="card border-0 shadow-sm">
              <div className="card-body p-4">
                <h2 className="h5 card-title">Historia serwisowa</h2>
                <p className="text-secondary mb-0">
                  Tutaj będą wyświetlane zapisane naprawy i przeglądy.
                </p>
              </div>
            </div>
          </div>
        </div>

        <section id="funkcje" className="pt-5 mt-4">
          <h2 className="h3 fw-bold mb-4">Co możesz zrobić?</h2>
          <div className="row g-3">
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body">
                  <h3 className="h5">Dodawać wpisy</h3>
                  <p className="text-secondary mb-0">
                    Zapisuj datę, przebieg, koszt i opis naprawy.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body">
                  <h3 className="h5">Przeglądać historię</h3>
                  <p className="text-secondary mb-0">
                    Miej wszystkie wykonane czynności w jednym miejscu.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body">
                  <h3 className="h5">Kontrolować koszty</h3>
                  <p className="text-secondary mb-0">
                    Sprawdzaj, ile kosztowały naprawy i przeglądy.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}