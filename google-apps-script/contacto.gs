/**
 * Apps Script — Formulario de contacto de Tejas Fantini.
 * Recibe el POST de /api/contacto (ya validado y saneado en el servidor del
 * sitio) y lo guarda en Google Sheets. Opcionalmente manda un aviso por email.
 *
 * === Cómo desplegarlo (una sola vez) ===
 * 1. Creá una hoja de cálculo en Google Sheets (ej: "Tejas Fantini — Contactos").
 * 2. Extensiones → Apps Script. Borrá el contenido y pegá este archivo.
 * 3. (Opcional) Cargá abajo NOTIFY_EMAIL con el mail donde querés recibir aviso
 *    de cada consulta. Dejalo en "" si no querés notificación.
 * 4. Implementar → Nueva implementación → tipo "Aplicación web".
 *    - Ejecutar como: yo (tu cuenta).
 *    - Quién tiene acceso: "Cualquiera" (necesario para recibir el POST del sitio).
 * 5. Autorizá los permisos que pide (Sheets + envío de mail si usás NOTIFY_EMAIL).
 * 6. Copiá la URL de la app web (termina en /exec) y cargala en Vercel y en
 *    .env.local como GOOGLE_SHEETS_CONTACTO_URL (SIN prefijo NEXT_PUBLIC_).
 *
 * Para probar rápido desde la terminal (reemplazá la URL):
 *   curl -X POST -H "Content-Type: application/json" \
 *     -d '{"tipo":"contacto","nombre":"Prueba","email":"p@p.com","mensaje":"hola"}' \
 *     "https://script.google.com/macros/s/XXXX/exec"
 */

const SHEET_NAME = "Contactos";
// Dejá "" para no enviar aviso por email. Podés poner varios separados por coma.
const NOTIFY_EMAIL = "ventas@jffantini.com.ar";

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow([
        "Fecha",
        "Nombre",
        "Email",
        "Teléfono",
        "Tipo de consulta",
        "Producto de interés",
        "Mensaje",
      ]);
      sheet.setFrozenRows(1);
    }

    const row = [
      data.fecha || new Date().toISOString(),
      data.nombre || "",
      data.email || "",
      data.telefono || "",
      data.tipoConsulta || "",
      data.productoInteres || "",
      data.mensaje || "",
    ];

    const nextRow = sheet.getLastRow() + 1;
    // Texto plano en todas las columnas: si no, Sheets interpreta un valor que
    // empieza con +, =, - o @ (ej. "+54 9 3525...") como fórmula y tira #ERROR!.
    sheet.getRange(nextRow, 1, 1, row.length).setNumberFormat("@");
    sheet.getRange(nextRow, 1, 1, row.length).setValues([row]);

    if (NOTIFY_EMAIL) {
      // Cuerpo en texto plano: no se interpreta como HTML, así que el contenido
      // del usuario no puede inyectar nada.
      const cuerpo =
        "Nueva consulta desde el sitio\n\n" +
        "Nombre: " + row[1] + "\n" +
        "Email: " + row[2] + "\n" +
        "Teléfono: " + row[3] + "\n" +
        "Tipo de consulta: " + row[4] + "\n" +
        "Producto de interés: " + row[5] + "\n" +
        "Mensaje:\n" + row[6] + "\n";
      MailApp.sendEmail({
        to: NOTIFY_EMAIL,
        subject: "Tejas Fantini — Nueva consulta de " + (row[1] || "web"),
        body: cuerpo,
        replyTo: row[2] || undefined,
      });
    }

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
