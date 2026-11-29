/**
 * Hànzì – backup su Google Sheets (facoltativo)
 * Incolla questo codice in Estensioni › Apps Script del tuo Google Sheet.
 * Poi: Distribuisci › Nuova distribuzione › App web
 *   - Esegui come: Me
 *   - Chi ha accesso: Chiunque
 * Copia l'URL che finisce con /exec nelle Impostazioni dell'app.
 *
 * Il foglio "Parole" contiene una tabella leggibile di tutte le parole e statistiche.
 * Il foglio "_backup" contiene il backup completo (usato da "Ripristina dal foglio").
 */
function doPost(e) {
  var data = JSON.parse(e.postData.contents);
  var ss = SpreadsheetApp.getActiveSpreadsheet();

  // 1) Tabella leggibile
  var sh = ss.getSheetByName('Parole') || ss.insertSheet('Parole');
  sh.clearContents();
  var header = [['ID', 'Livello', 'Hanzi', 'Pinyin', 'Italiano', 'Inglese', 'Categorie', 'Nota', 'Viste', 'Giuste', 'Sbagliate', 'Precisione %', 'Preferito']];
  sh.getRange(1, 1, 1, header[0].length).setValues(header).setFontWeight('bold');
  if (data.rows && data.rows.length) {
    sh.getRange(2, 1, data.rows.length, data.rows[0].length).setValues(data.rows);
  }
  sh.setFrozenRows(1);

  // 2) Backup completo (JSON spezzato in blocchi per il limite di 50.000 caratteri per cella)
  delete data.rows;
  var json = JSON.stringify(data);
  var bk = ss.getSheetByName('_backup') || ss.insertSheet('_backup');
  bk.clearContents();
  var chunks = [];
  for (var i = 0; i < json.length; i += 45000) chunks.push([json.substring(i, i + 45000)]);
  bk.getRange(1, 1).setValue(new Date());
  bk.getRange(2, 1, chunks.length, 1).setValues(chunks);

  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  var bk = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('_backup');
  if (!bk || bk.getLastRow() < 2) {
    return ContentService.createTextOutput('{}').setMimeType(ContentService.MimeType.JSON);
  }
  var vals = bk.getRange(2, 1, bk.getLastRow() - 1, 1).getValues();
  var json = vals.map(function (r) { return r[0]; }).join('');
  return ContentService.createTextOutput(json).setMimeType(ContentService.MimeType.JSON);
}
