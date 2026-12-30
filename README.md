# RythMax

**Il Massimo del Ritmo** · V 4.2 – web app per lo studio della batteria: routine settimanale, metronomo e diario.
Funziona nel browser, si aggiunge alla schermata Home di iPad e telefono e, dopo la prima apertura, si usa anche senza connessione.

## Metterla online con GitHub Pages

1. Su GitHub crea un repository, per esempio `rythmax`. Con un account gratuito deve essere **Public**.
2. Nel repository: **Add file → Upload files**. Trascina **il contenuto** di questa cartella (compresa la cartella `fonts`), non la cartella stessa: `index.html` deve stare al primo livello. Poi **Commit changes**.
3. **Settings → Pages → Build and deployment**: Source `Deploy from a branch`, Branch `main`, cartella `/ (root)`, poi **Save**.
4. Dopo qualche minuto l'app è su `https://NOMEUTENTE.github.io/rythmax/`.

## Installarla su iPad

Apri l'indirizzo in Safari, poi **Condividi → Aggiungi alla schermata Home**.

## Usarla senza connessione

La prima volta aprila **con la connessione**, dall'icona sulla schermata Home, e lasciala aperta qualche secondo: salva tutto quello che le serve. Da lì in poi funziona anche offline, metronomo e suoni compresi. La prima volta scarica circa 5 MB di suoni registrati, poi non più. Se i suoni non sono ancora arrivati, l'app usa quelli sintetici.

## Aggiornarla

Carica i file nuovi al posto dei vecchi (stesso procedimento del punto 2). I dati salvati nell'app non cambiano.

## Dati

Log e impostazioni restano solo nel browser del dispositivo: non finiscono su GitHub. Ogni indirizzo ha i suoi: per portarli qui da un'altra copia dell'app, o per conservarli, usa il backup nel Profilo (esporta e importa). Se accendi **Backup online**, una copia cifrata va anche in un database Cloudflare nell'Unione Europea: la legge solo chi ha il codice.

Anche la registrazione dell'ultima sessione resta solo sul dispositivo; non fa parte del backup. Quello che il microfono sente durante l'**Esame a Prima vista** viene analizzato sul momento e non viene salvato. Anche le immagini di spartiti da trascrivere restano sul dispositivo e non vengono salvate.

## File

| File | A cosa serve |
|---|---|
| `index.html` | tutta l'app; aree ed esercizi sono all'inizio dello script (`AREAS`, `EX0`), seguiti dagli spartiti (`SPART`) |
| `sw.js` | uso senza connessione e aggiornamenti; se modifichi l'app a mano, aumenta il numero in `btimer-v…` |
| `suoni-1.js` | suoni registrati di batteria, clave e basso; se lo sostituisci, cambia il numero nel nome, anche in `index.html` e `sw.js` |
| `suoni-2.js` | piatto crash registrato |
| `manifest.webmanifest` | nome, colori e icone dell'app installata |
| `icon-*.png` | icone |
| `fonts/` | carattere Outfit, con la sua licenza (SIL Open Font License) |

## Crediti

- Icona del metronomo: *Metronome* di Gregor Cresnar, da Noun Project.
- Carattere: Outfit, SIL Open Font License 1.1.
- Suoni registrati, tutti con licenza CC0 1.0 (pubblico dominio): batteria, crash e crosstick da [Virtuosity Drums](https://github.com/sfzinstruments/virtuosity_drums), clave da [VCSL](https://github.com/sgossner/VCSL), contrabbasso da [Meatbass](https://github.com/sfzinstruments/karoryfer.meatbass), basso elettrico da [Growlybass](https://github.com/sfzinstruments/karoryfer.growlybass).
- Il riconoscimento di cassa, rullante e charly nell'Esame è stato addestrato, oltre che su una registrazione propria, su Virtuosity Drums, [Big Rusty Drums](https://github.com/sfzinstruments/karoryfer.big-rusty-drums), [Unruly Drums](https://github.com/sfzinstruments/karoryfer.unruly-drums) (CC0 1.0), [MuldjordKit](https://github.com/freepats/muldjordkit) (CC BY 4.0) e [The Open Source Drumkit](https://github.com/crabacus/the-open-source-drumkit). I loro suoni non sono nell'app.

## Crediti

Parte dei groove dell'Esame a Prima vista viene dal [Groove MIDI Dataset](https://magenta.tensorflow.org/datasets/groove) di Google (Jon Gillick, Adam Roberts, Jesse Engel, Douglas Eck, David Bamman, *Learning to Groove with Inverse Sequence Transformations*, 2019), licenza [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Sono linee di cassa e rullante portate sulla griglia, con il charly del livello.
