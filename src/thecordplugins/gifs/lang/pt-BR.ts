/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";

/** Brazilian Portuguese strings of the Gifs plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "GIF picker that stays open after sending and opens on Favorites, folders besides Favorites, GIF farming from chosen channels, GIFs that show at once, a GIF maker that captions any media in chat or in the picker, and WhatsApp stickers imported as GIFs": "Seletor de GIF que fica aberto depois de enviar e abre nos Favoritos, pastas além dos Favoritos, coleta de GIFs dos canais escolhidos, GIFs que aparecem na hora e um criador de GIF que legenda qualquer mídia no chat ou no seletor e figurinhas do WhatsApp importadas como GIF",

    // option titles (generated from the option keys) and descriptions
    "Keep Picker Open": "Manter seletor aberto",
    "Keep the GIF picker open after sending a GIF": "Mantém o seletor de GIFs aberto depois de enviar um GIF",
    "Close With Ctrl": "Fechar com Ctrl",
    "Ctrl+click a GIF to send it and close the picker like Discord normally does": "Ctrl+clique em um GIF para enviá-lo e fechar o seletor, como o Discord faz normalmente",
    "Focus Chat After Send": "Foco no chat após enviar",
    "Move the focus back to the chat box after sending a GIF (off = the GIF search keeps the focus)": "Devolve o foco à caixa de chat depois de enviar um GIF (desligado = a busca de GIFs mantém o foco)",
    "Fast Gifs": "GIFs rápidos",
    "Show GIFs at once in low quality, then sharpen them as the bigger versions arrive (picker and chat)": "Mostrar os GIFs na hora em baixa qualidade e deixá-los mais nítidos conforme chegam as versões maiores (seletor e chat)",
    "Fast Gifs Direct Tenor": "GIFs rápidos também no chat",
    "In chat Discord loads Tenor GIFs through its proxy, which only has the big version: load them straight from Tenor instead (Tenor sees your IP, as it already does in the picker)": "No chat o Discord carrega os GIFs do Tenor pelo proxy dele, que só tem a versão grande: carregá-los direto do Tenor (o Tenor vê seu IP, como já acontece no seletor)",
    "Collections": "Coleções",
    "Folders in the GIF picker besides Favorites. Right click a GIF in chat or in the picker to add it to a folder": "Pastas no seletor de GIFs além dos Favoritos. Clique com o botão direito em um GIF no chat ou no seletor para adicioná-lo a uma pasta",
    "Only Show Collections": "Mostrar só as coleções",
    "Show only your folders in the picker, hide Tenor's trending categories": "Mostra só as suas pastas no seletor e esconde as categorias em alta do Tenor",
    "Prevent Duplicates": "Evitar duplicados",
    "Refuse to add the same GIF twice to a folder": "Recusa adicionar o mesmo GIF duas vezes a uma pasta",
    "Confirm Deletions": "Confirmar exclusões",
    "Ask before deleting a folder or removing a GIF from it": "Pergunta antes de excluir uma pasta ou de remover um GIF dela",
    "Collections Sort": "Ordem das coleções",
    "How folders are sorted in the picker": "Como as pastas são ordenadas no seletor",
    "Collections Tools": "Ferramentas das coleções",
    "Import, export or wipe your folders": "Importe, exporte ou apague as suas pastas",
    "Farm Channels": "Canais de coleta",
    "GIF farming: IDs of the channels to harvest, separated by commas. Every GIF posted there is saved into a folder named after the channel": "Coleta de GIFs: IDs dos canais a coletar, separados por vírgula. Todo GIF enviado neles é salvo em uma pasta com o nome do canal",
    "Farm History": "Coletar o histórico",
    "Also harvest the past of farmed channels (scans the whole history, resumes where it stopped after a restart)": "Coleta também o passado dos canais (varre todo o histórico e, depois de reiniciar, continua de onde parou)",
    "Farm Panel": "Painel de coleta",
    "Farming status": "Estado da coleta",

    // sort component
    "Sort by": "Ordenar por",
    "Name": "Nome",
    "Creation date": "Data de criação",
    "Last update": "Última atualização",
    "Order": "Ordem",
    "Ascending": "Crescente",
    "Descending": "Decrescente",

    // tools
    "Import folders": "Importar pastas",
    "Export folders": "Exportar pastas",
    "Delete all folders": "Excluir todas as pastas",
    "Importing replaces all your current folders.": "Importar substitui todas as suas pastas atuais.",
    "Import": "Importar",
    "Cancel": "Cancelar",
    "This deletes every folder and every GIF in them.": "Isto exclui todas as pastas e todos os GIFs dentro delas.",
    "Delete everything": "Excluir tudo",
    "Folders imported.": "Pastas importadas.",

    // context menus
    "Add to folder": "Adicionar à pasta",
    "New folder": "Nova pasta",
    "Folder info": "Informações da pasta",
    "Rename": "Renomear",
    "Delete folder": "Excluir pasta",
    "Remove": "Remover",
    "Info": "Informações",
    "Copy URL": "Copiar URL",
    "URL copied": "URL copiada",
    "Move to folder": "Mover para pasta",
    "Delete this folder and everything in it?": "Excluir esta pasta e tudo o que há nela?",
    "Remove this GIF from the folder?": "Remover este GIF da pasta?",
    "Delete": "Excluir",
    "That folder already exists": "Já existe uma pasta com esse nome",
    "Your GIF folders could not be read, so nothing was saved. Restart Discord.": "Não foi possível ler suas pastas de GIFs, então nada foi salvo. Reinicie o Discord.",
    "This GIF is already in the folder": "Este GIF já está na pasta",

    // modals
    "Folder": "Pasta",
    "GIFs": "GIFs",
    "Created": "Criada",
    "Last updated": "Última atualização",
    "GIF": "GIF",
    "Added": "Adicionado",
    "Width": "Largura",
    "Height": "Altura",
    "Close": "Fechar",
    "Pick the destination folder": "Escolha a pasta de destino",
    "Folder name": "Nome da pasta",
    "Create": "Criar",
    "Rename folder": "Renomear pasta",
    "New name": "Novo nome",
    "Name can't be longer than 24 characters": "O nome não pode ter mais de 24 caracteres",
    "Unknown": "Desconhecido",

    // farming panel
    "No channel to farm. Paste one or more channel IDs in the field above.": "Nenhum canal para coletar. Cole um ou mais IDs de canal no campo acima.",
    "Scan past": "Varrer o passado",
    "Resume": "Continuar",
    "Rescan past": "Varrer o passado de novo",
    "Stop": "Parar",
    "Forget progress": "Esquecer progresso",

    // picker on Favorites and GIF maker
    "Open On Favorites": "Abrir nos Favoritos",
    "Open the GIF picker on your Favorites instead of the trending categories": "Abre o seletor de GIF nos seus Favoritos em vez das categorias em alta",
    "Gif Maker": "Criador de GIF",
    "Make GIF: right click an image, video or GIF in chat, or a result in the picker, to turn it into a GIF with a caption or a speech bubble, then send or save it": "Make GIF: clique com o botão direito em uma imagem, vídeo ou GIF no chat, ou em um resultado do seletor, para transformá-lo em um GIF com legenda ou balão de fala, depois envie ou salve",
    "Gif Maker Max Width": "Largura máxima proposta",
    "Largest width the GIF maker proposes for a new GIF (bigger sources are scaled down, you can still type up to 1024)": "Maior largura que o criador de GIF propõe para um novo GIF (fontes maiores são reduzidas, você ainda pode digitar até 1024)",
    "Gif Maker Max Height": "Altura máxima proposta",
    "Largest height the GIF maker proposes for a new GIF": "Maior altura que o criador de GIF propõe para um novo GIF",
    "Make GIF": "Criar GIF",
    "Edit GIF": "Editar GIF",
    "Send": "Enviar",
    "Export": "Exportar",
    "Generating GIF...": "Gerando GIF...",
    "Captions": "Legendas",
    "None": "Nenhuma",
    "Caption": "Legenda",
    "Bubble": "Balão",
    "Text": "Texto",
    "Enter caption...": "Digite a legenda...",
    "Font": "Fonte",
    "Font size": "Tamanho da fonte",
    "Pick a font": "Escolha uma fonte",
    "Click on the preview to position the bubble tip": "Clique na prévia para posicionar a ponta do balão",
    "Tip base": "Base da ponta",
    "Dimensions": "Dimensões",
    "Video load timed out": "Tempo esgotado ao carregar o vídeo",
    "Video capture timed out": "Tempo esgotado ao capturar o vídeo",
    "Unsupported animated image format": "Formato de imagem animada não suportado",

    // sticker import
    "Sticker Import": "Importar figurinhas",
    "WhatsApp stickers (or any image) into a folder, as GIFs: drag them in from WhatsApp Desktop": "Figurinhas do WhatsApp (ou qualquer imagem) em uma pasta, como GIF: arraste do WhatsApp Desktop",
    "Import stickers": "Importar figurinhas",
    "Drag stickers here from WhatsApp Desktop, or choose image files. They become GIFs in a folder of the GIF picker.": "Arraste aqui as figurinhas do WhatsApp Desktop, ou escolha arquivos de imagem. Elas viram GIFs em uma pasta do seletor de GIFs.",
    "Drop stickers here": "Solte as figurinhas aqui",
    "Choose files": "Escolher arquivos",
    "Clear": "Limpar",
    "Size": "Tamanho",
    "Small (160 px)": "Pequeno (160 px)",
    "Medium (256 px)": "Médio (256 px)",
    "Large (512 px, as on WhatsApp)": "Grande (512 px, como no WhatsApp)",
    "Import stickers here": "Importar figurinhas aqui",
};

/** Dynamic texts of the farming status line. */
const rules: Rule[] = [
    [/^(\d+) GIFs saved · scanning the past: (\d+) messages read(.*)$/, "$1 GIFs salvos · varrendo o passado: $2 mensagens lidas$3"],
    [/^(\d+) GIFs saved · past fully scanned \((\d+) messages\)(.*)$/, "$1 GIFs salvos · passado varrido por completo ($2 mensagens)$3"],
    [/^(\d+) GIFs saved · scan paused at (\d+) messages(.*)$/, "$1 GIFs salvos · varredura pausada em $2 mensagens$3"],
    [/^(\d+) GIFs saved · past not scanned yet(.*)$/, "$1 GIFs salvos · passado ainda não varrido$2"],
    [/ · error: /, " · erro: "],
    // GIF maker errors
    [/^Failed to load image: (.+)$/, "Falha ao carregar a imagem: $1"],
    [/^fetch failed: (\d+)$/, "Download falhou: $1"],
    [/^Video load failed: (.+)$/, "Falha ao carregar o vídeo: $1"],
    [/^Invalid video: (.+)$/, "Vídeo inválido: $1"],
    [/^Video failed while playing \((.+)\)$/, "O vídeo falhou durante a reprodução ($1)"],
    [/^(\d+) files ready$/, "$1 arquivos prontos"],
    [/^Converting (\d+) of (\d+)$/, "Convertendo $1 de $2"],
    [/^Sending (\d+) of (\d+)$/, "Enviando $1 de $2"],
    [/^They are sent once in (.+), and everyone there sees them\. A GIF in a folder needs a link, this is how it gets one: use a channel only you can see, like one in a server of your own\.$/, "Elas são enviadas uma vez em $1, e todos ali as veem. Um GIF numa pasta precisa de um link, e é assim que ganha um: use um canal que só você vê, como um de um servidor seu."],
    [/^Added (\d+), already imported (\d+), failed (\d+)$/, "$1 adicionados, $2 já importados, $3 com falha"],
];

export default { strings, rules } satisfies PluginStrings;
