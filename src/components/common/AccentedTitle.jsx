/**
 * Divide un título en dos partes con el marcador "|".
 * La segunda parte se muestra con la serif dorada en cursiva.
 *
 * Ejemplo: "Áreas de |Práctica" → "Áreas de " + <em>Práctica</em>
 */
export default function AccentedTitle({ text }) {
  const [lead, accent] = String(text).split('|');
  if (!accent) return text;

  return (
    <>
      {lead}
      <em>{accent}</em>
    </>
  );
}
