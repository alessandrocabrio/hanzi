# Hànzì – Flashcard di cinese per iPhone

App personale (PWA): si installa dalla Home dell'iPhone tramite Safari, funziona offline, a schermo intero, senza App Store.

## File
| File | Cosa fa |
|---|---|
| `index.html` | L'app |
| `hsk-data.js` | 500 parole HSK 1–2 (sillabo HSK 3.0, nov. 2025) con pinyin, italiano, inglese, categoria |
| `sw.js`, `manifest.webmanifest`, `icon-*.png` | Offline + icona sulla Home |
| `google-apps-script.gs` | (Facoltativo) backup su Google Sheets |

## Installazione sull'iPhone (una volta sola, ~5 minuti)
L'app deve stare su un indirizzo **https**. Il modo gratuito più semplice è GitHub Pages:

1. Crea un account gratuito su github.com.
2. **New repository** → nome es. `hanzi` → *Public* → Create.
3. **Add file › Upload files** → trascina **tutti i file di questa cartella** → *Commit changes*.
4. **Settings › Pages** → *Source: Deploy from a branch* → Branch `main`, cartella `/ (root)` → Save.
5. Dopo 1–2 minuti l'app è su `https://TUONOME.github.io/hanzi/`.
6. Sull'iPhone apri quell'indirizzo **in Safari** → tasto **Condividi** → **Aggiungi alla schermata Home**.

Apri sempre l'app dall'icona sulla Home: così i dati restano salvati in modo permanente.

> Alternativa senza GitHub: app.netlify.com/drop → trascina la cartella (serve un account gratuito per tenerla online).

> Nota privacy: con un repository pubblico, la lista di parole è visibile a chi conosce l'indirizzo. I **tuoi** dati (parole aggiunte, statistiche) restano solo sul telefono.

## Pronuncia
Usa la voce cinese di iOS. Per una voce migliore: **Impostazioni iPhone › Accessibilità › Contenuto letto › Voci › Cinese (Cina continentale)** → scarica una voce "Avanzata/Premium". Poi scegli la voce in Impostazioni dell'app.

## Backup
- **Esporta backup** (Impostazioni app) → salva il file `.json` in File/iCloud Drive. **Importa** per ripristinare.
- **Google Sheets (facoltativo):**
  1. Crea un nuovo Google Sheet → **Estensioni › Apps Script**.
  2. Cancella il codice esistente, incolla il contenuto di `google-apps-script.gs`, salva.
  3. **Distribuisci › Nuova distribuzione** → tipo **App web** → *Esegui come: Me* · *Chi ha accesso: Chiunque* → Distribuisci → autorizza.
  4. Copia l'URL che finisce con `/exec` e incollalo nelle Impostazioni dell'app.
  5. **Invia al foglio** crea il foglio "Parole" (tabella leggibile) e "_backup". **Ripristina dal foglio** riporta tutto sul telefono.
  L'URL è "segreto": chi lo conosce può leggere/scrivere il backup, quindi non condividerlo.

## Aggiornare l'app
Sostituisci i file su GitHub; l'app si aggiorna da sola alla successiva apertura con connessione. I tuoi dati non vengono toccati.

## Audio
455 parole HSK hanno una registrazione di una persona madrelingua (progetto [audio-cmn](https://github.com/hugolpz/audio-cmn), licenza CC BY-SA). Le altre 45 parole e quelle che aggiungi tu usano la voce dell'iPhone. Le registrazioni (~5,5 MB) vengono scaricate in background la prima volta, poi funzionano offline.
