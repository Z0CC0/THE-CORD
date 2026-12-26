# THE CORD

Un client mod per l'app desktop di Discord: pochi plugin grossi, uno per argomento, fatti di funzioni che si accendono e si spengono una per una. L'interfaccia è in inglese e in altre undici lingue, italiano compreso.

[English version](README.md)

Il motore (iniettore, patcher, impostazioni, aggiornatore, API dei plugin) deriva da [Vencord](https://github.com/Vendicated/Vencord). THE CORD non è legato a Vencord né a Discord.

**Prima di usarlo**

- I client mod violano i Termini di servizio di Discord: un rischio per l'account c'è.
- Funziona con il Discord normale, quello basato su Electron. Non funziona con il client nativo in Rust («Phoenix»).
- Il progetto è considerato concluso e non è mantenuto attivamente. Se un aggiornamento di Discord rompe qualcosa, vedi [Aggiornare il motore](#aggiornare-il-motore).

## Installazione

Servono [Git](https://git-scm.com), [Node.js](https://nodejs.org) 22 o più recente e [pnpm](https://pnpm.io) (`npm i -g pnpm`).

```bash
git clone https://github.com/Z0CC0/THE-CORD.git
cd THE-CORD
pnpm install --frozen-lockfile
pnpm build
```

Chiudi Discord del tutto, anche dall'area di notifica, poi:

```bash
pnpm inject
```

Discord caricherà THE CORD dalla cartella `dist/` del tuo clone: **non spostare la cartella**, o rilancia `pnpm inject` dopo averla spostata. Al riavvio trovi **THE CORD** nelle impostazioni di Discord. Per toglierlo: Discord chiuso e `pnpm uninject`.

Su Windows bastano i file da aprire con un doppio clic: `INIETTA.cmd` compila e installa, `COSTRUISCI.cmd` compila, `AGGIORNA.cmd` scarica le novità e compila, `AGGIORNA-MOTORE.cmd` aggiorna il motore, `RIAVVIA.cmd` riavvia Discord, `RIMUOVI.cmd` toglie THE CORD.

## Plugin

Sono in Impostazioni > THE CORD > Plugins. Ogni cartella in `src/thecordplugins/` ha una guida in inglese con opzioni, dati e limiti.

- **Anteprima**: ultimo messaggio sotto ogni DM e avvisi dentro Discord col testo dei messaggi nuovi.
- **Chat**: scudo contro le truffe, traduzione dei messaggi, chat scaricate in 9 formati, compressione dei file troppo grossi, animazioni sempre attive.
- **Focus**: profili di notifica con persone, parole e orari, e riepilogo di cosa ti sei perso.
- **Gifs**: selettore che resta aperto, cartelle, raccolta automatica dai canali, editor di didascalie, sticker di WhatsApp come GIF.
- **Interfaccia**: i pezzi di Discord da spostare, ridimensionare, nascondere o far fluttuare.
- **Libreria**: immagini, video, GIF, file e link delle chat in un posto solo, sul tuo PC.
- **Lingua**: l'interfaccia di THE CORD in 11 lingue.
- **Musica**: Spotify che non si ferma mentre parli e un lettore in basso a sinistra.
- **Profili**: ruoli e profili espansi, indicatori di piattaforma, durata dei timeout, ricerca di nomi utente liberi.
- **Pulizia**: nasconde la pubblicità di Nitro, Negozio e Missioni, senza sbloccare niente.
- **Rivela**: messaggi eliminati e modificati, canali nascosti, registro degli eventi.
- **Sistema**: backup e ripristino; aggiornamenti di Discord solo dopo conferma.
- **Vocale**: anteprima degli stream, immagine propria come anteprima, finto muto e finto sordo.

## Dati

Impostazioni, CSS e temi stanno in `%APPDATA%\THE CORD`; i dati dei plugin nell'IndexedDB di Discord. Il progetto non ha un server e non riceve niente.

## Modificarlo

Parti da `src/thecordplugins/`; il nome visibile si cambia in `src/shared/brand.ts`; le regole del progetto sono in `AGENTS.md`. Un esempio di plugin è nel [README inglese](README.md#modify-it). Dopo una modifica: `pnpm build`, `pnpm testTsc`, `pnpm lint`, poi riavvia Discord.

### Aggiornare il motore

Quando Discord cambia, la correzione arriva di solito da Vencord: `AGGIORNA-MOTORE.cmd` la scarica e la fonde. Aspettati dei conflitti da risolvere a mano, soprattutto sui plugin di Vencord che qui non ci sono.

## Licenza

[GPL-3.0-or-later](LICENSE): puoi usarlo, modificarlo e ridistribuirlo, tenendo la stessa licenza e il codice aperto nelle versioni che distribuisci. Non può essere MIT perché deriva da codice GPL. I crediti sono nel [README inglese](README.md#credits).
