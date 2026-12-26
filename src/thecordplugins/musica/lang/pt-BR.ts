/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Strings } from "../../lingua/types";

/** Brazilian Portuguese strings of the Musica plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Spotify keeps playing while you talk, and a player at the bottom left to skip, pause and seek": "O Spotify continua tocando enquanto você fala, e um player no canto inferior esquerdo para pular, pausar e avançar",

    // option titles (generated from the option keys) and descriptions
    "No Spotify Auto Pause": "Spotify não pausa",
    "Don't pause Spotify when you talk in a voice channel for more than 30 seconds": "Não pausar o Spotify quando você fala num canal de voz por mais de 30 segundos",
    "Keep Spotify Activity On Idle": "Atividade do Spotify quando ausente",
    "Keep showing what you listen to in your status while you are idle": "Continuar mostrando no seu status o que você ouve enquanto está ausente",
    "Player": "Player",
    "Spotify player above the account panel at the bottom left (needs Spotify connected in Discord's Connections)": "Player do Spotify acima do painel da conta no canto inferior esquerdo (precisa do Spotify conectado em Conexões do Discord)",
    "Hover Controls": "Controles ao passar",
    "Show the player buttons only when the mouse is over it": "Mostrar os botões do player só com o mouse em cima",
    "Match Background": "Fundo igual ao tema",
    "Make the player blend into the background behind it, and flip the text and icons to black or white for the best contrast": "Funde o player com o fundo atrás dele e deixa o texto e os ícones pretos ou brancos para o melhor contraste",
    "Media Keys Fallback": "Teclas de mídia como reserva",
    "Without Spotify Premium, play, pause, next and previous are sent as media keys (volume, seek, shuffle and repeat need Premium)": "Sem Spotify Premium, tocar, pausar, próxima e anterior são enviados como teclas de mídia (volume, avançar, aleatório e repetir precisam do Premium)",
    "Previous Button Restarts Track": "Anterior reinicia a faixa",
    "Previous restarts the current track if it has been playing for more than 3 seconds": "Anterior reinicia a faixa atual se ela estiver tocando há mais de 3 segundos",
    "Use Spotify Uris": "Abrir no app do Spotify",
    "Open links in the Spotify app instead of the browser": "Abrir os links no app do Spotify em vez do navegador",

    // player
    "Copy Song Name": "Copiar nome da música",
    "Copy Song Link": "Copiar link da música",
    "Open Song in Spotify": "Abrir música no Spotify",
    "Copy Artist Name": "Copiar nome do artista",
    "Copy Artist Link": "Copiar link do artista",
    "Open Artist in Spotify": "Abrir artista no Spotify",
    "Copy Album Name": "Copiar nome do álbum",
    "Copy Album Link": "Copiar link do álbum",
    "Open Album in Spotify": "Abrir álbum no Spotify",
    "Open Album": "Abrir álbum",
    "View Album Cover": "Ver capa",
    "Volume": "Volume",
    "by": "de",
    "on": "em",
    "Failed to render Spotify Modal :(": "Não foi possível mostrar o player do Spotify :(",
    "Check the console for errors": "Veja os erros no console",
};

export default { strings } satisfies PluginStrings;
