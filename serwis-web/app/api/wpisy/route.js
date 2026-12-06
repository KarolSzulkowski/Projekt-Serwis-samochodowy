import db from "../../../lib/db";

export async function GET() {
  const wpisy = db
    .prepare("SELECT * FROM wpisy ORDER BY data DESC, id DESC")
    .all();

  return Response.json(wpisy);
}

export async function POST(request) {
  let dane;

  try {
    dane = await request.json();
  } catch {
    return Response.json(
      { blad: "Nie udało się odczytać danych JSON." },
      { status: 400 }
    );
  }

  const { nazwa, data, przebieg, koszt, opis = "" } = dane;

  const poprawnaData =
    typeof data === "string" && /^\d{4}-\d{2}-\d{2}$/.test(data);

  if (
    typeof nazwa !== "string" ||
    nazwa.trim().length === 0 ||
    nazwa.length > 100 ||
    !poprawnaData ||
    !Number.isInteger(przebieg) ||
    przebieg < 0 ||
    typeof koszt !== "number" ||
    !Number.isFinite(koszt) ||
    koszt < 0 ||
    typeof opis !== "string" ||
    opis.length > 1000
  ) {
    return Response.json(
      { blad: "Sprawdź nazwę, datę, przebieg, koszt i opis wpisu." },
      { status: 400 }
    );
  }

  const wynik = db
    .prepare(
      `INSERT INTO wpisy (nazwa, data, przebieg, koszt, opis)
       VALUES (?, ?, ?, ?, ?)`
    )
    .run(nazwa.trim(), data, przebieg, koszt, opis.trim());

  const nowyWpis = db
    .prepare("SELECT * FROM wpisy WHERE id = ?")
    .get(wynik.lastInsertRowid);

  return Response.json(nowyWpis, { status: 201 });
}