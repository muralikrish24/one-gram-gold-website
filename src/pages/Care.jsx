import PageHeader from "../components/PageHeader.jsx";

const steps = [
  ["Keep it dry", "Remove jewellery before bathing, swimming or exercise. Water and sweat wear the plating."],
  ["Wear it last", "Put on jewellery after perfume, hair spray and makeup."],
  ["Wipe after use", "Clean with a soft dry cloth to remove oil and sweat."],
  ["Store separately", "Keep each piece in a zip pouch or soft box so pieces don't scratch each other."],
  ["Avoid harsh cleaners", "Do not use soap, toothpaste or chemical polish."],
];

export default function Care() {
  return (
    <>
      <PageHeader title="Jewellery care" subtitle="Five habits that keep the gold finish bright." />
      <main className="wrap prose">
        <ol className="care">
          {steps.map(([t, d]) => (<li key={t}><strong>{t}.</strong> {d}</li>))}
        </ol>
      </main>
    </>
  );
}
