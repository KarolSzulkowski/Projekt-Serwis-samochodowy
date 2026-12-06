import db from "../../../../lib/db";

function poprawneDane(dane) {
  return (
    dane &&
    typeof dane === "object" &&
    !Array.isArray(dane) &&
    typeof dane.nazwa === "string" &&
    dane.nazwa.trim().length > 0 &&
    dane.nazwa.length <= 100 &&
    typeof dane.data === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(dane.data) &&
    Number.isInteger(dane.przebieg) &&
    dane.przebieg >= 0 &&
    typeof dane.koszt === "number" &&
    Number.isFinite(dane.koszt) &&
    dane.koszt >= 0 &&
    (dane.opis === undefined ||
      (typeof dane.opis === "string" && dane.opis.length <= 1000))
  );
}

export async function GET(request, { params }) {
  const { id } = await params;
  const wpis = db.prepare("SELECT * FROM wpisy WHERE id = ?").get(Number(id));

  if (!wpis) {
    return Response.json({ blad: "Nie znaleziono wpisu." }, { status: 404 });
  }

  return Response.json(wpis);
}

export async function PUT(request, { params }) {
  const { id } = await params;
  const idWpisu = Number(id);

  if (!Number.isInteger(idWpisu) || idWpisu < 1) {
    return Response.json({ blad: "Nieprawidłowy identyfikator." }, { status: 400 });
  }

  let dane;

  try {
    dane = await request.json();
  } catch {
    return Response.json({ blad: "Nie udało się odczytać danych JSON." }, { status: 400 });
  }

  if (!poprawneDane(dane)) {
    return Response.json(
      { blad: "Sprawdź nazwę, datę, przebieg, koszt i opis wpisu." },
      { status: 400 }
    );
  }

  const wynik = db
    .prepare(
      `UPDATE wpisy
       SET nazwa = ?, data = ?, przebieg = ?, koszt = ?, opis = ?
       WHERE id = ?`
    )
    .run(
      dane.nazwa.trim(),
      dane.data,
      dane.przebieg,
      dane.koszt,
      dane.opis?.trim() ?? "",
      idWpisu
    );

  if (wynik.changes === 0) {
    return Response.json({ blad: "Nie znaleziono wpisu." }, { status: 404 });
  }

  const wpis = db.prepare("SELECT * FROM wpisy WHERE id = ?").get(idWpisu);
  return Response.json(wpis);
}

export async function DELETE(request, { params }) {
  const { id } = await params;
  const idWpisu = Number(id);

  if (!Number.isInteger(idWpisu) || idWpisu < 1) {
    return Response.json({ blad: "Nieprawidłowy identyfikator." }, { status: 400 });
  }

  const wynik = db.prepare("DELETE FROM wpisy WHERE id = ?").run(idWpisu);

  if (wynik.changes === 0) {
    return Response.json({ blad: "Nie znaleziono wpisu." }, { status: 404 });
  }

  return new Response(null, { status: 204 });
}