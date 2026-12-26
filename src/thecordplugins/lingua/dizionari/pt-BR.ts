/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * Brazilian Portuguese for the engine's own interface (settings section, plugin
 * list, plugin modal, updater, notifications, prompts). Keys are the exact
 * English text nodes as rendered. Plugins ship their own strings in a
 * `translations["pt-BR"]` map on the plugin object.
 */

import type { LanguagePack, Rule, Strings } from "../types";

const strings: Strings = {
    // ---- Lingua plugin
    "Language": "Idioma",
    "Language of THE CORD's interface": "Idioma da interface do THE CORD",
    "Same as Discord": "Igual ao Discord",
    "English": "Inglês",
    "Shows THE CORD's interface in your language (follows Discord's language, or pick one). Turn it off for English": "Mostra a interface do THE CORD no seu idioma (segue o do Discord, ou escolha um). Desative para inglês",

    // ---- sidebar
    "Plugins": "Plugins",
    "Themes": "Temas",
    "THE CORD Settings": "Configurações do THE CORD",

    // ---- main tab
    "Quick Actions": "Ações rápidas",
    "Notification Log": "Registro de notificações",
    "Edit QuickCSS": "Editar QuickCSS",
    "Relaunch Discord": "Reiniciar o Discord",
    "Open Settings Folder": "Abrir pasta de configurações",
    "View Source Code": "Ver código-fonte",
    "Settings": "Configurações",
    "Hint: You can change the position of this settings section in the": "Dica: você pode mudar a posição desta seção nas",
    "settings of the Settings plugin": "configurações do plugin Settings",
    "Enable Custom CSS": "Ativar CSS personalizado",
    "Apply your configured QuickCSS": "Aplica o QuickCSS que você configurou",
    "Enable React Developer Tools": "Ativar React Developer Tools",
    "Mainly useful for plugin developers. Ignore this if you don't know what it is": "Útil principalmente para quem desenvolve plugins. Se você não sabe o que é, ignore",
    "Disable the window frame": "Desativar a moldura da janela",
    "Enable the system's title bar in addition to Discord's custom one": "Mostra a barra de título do sistema além da barra personalizada do Discord",
    "Enable window transparency": "Ativar transparência da janela",
    "A theme that supports transparency is required or this will do nothing. Stops the window from being resizable as a side effect": "É preciso um tema que suporte transparência, senão isto não faz nada. Efeito colateral: a janela deixa de ser redimensionável",
    "Register Ctrl+Q as shortcut to close Discord (Alternative to Alt+F4)": "Usar Ctrl+Q como atalho para fechar o Discord (alternativa ao Alt+F4)",
    "Disable minimum window size": "Desativar tamanho mínimo da janela",
    "Allows you to resize the window to any size, even smaller than Discord's minimum size": "Permite redimensionar a janela para qualquer tamanho, até menor que o mínimo do Discord",
    "Block Discord Analytics": "Bloquear as estatísticas do Discord",
    "Updates": "Atualizações",
    "Backup & Restore": "Backup e restauração",

    // ---- updater
    "Automatically update": "Atualizar automaticamente",
    "Automatically update THE CORD without confirmation prompt": "Atualiza o THE CORD sem pedir confirmação",
    "Get notified when an automatic update completes": "Avisar quando uma atualização automática terminar",
    "Show a notification when THE CORD automatically updates": "Mostra uma notificação quando o THE CORD se atualiza sozinho",
    "Repo": "Repositório",
    "Failed to retrieve - check console": "Falha ao obter: veja o console",
    "Loading...": "Carregando...",
    "Check for Updates": "Buscar atualizações",
    "Update Now": "Atualizar agora",
    "Up to Date!": "Tudo atualizado!",
    "No updates found!": "Nenhuma atualização encontrada!",
    "There is 1 Update": "Há 1 atualização",
    "Update Success!": "Atualização concluída!",
    "Successfully updated. Restart now to apply the changes?": "Atualizado com sucesso. Reiniciar agora para aplicar as mudanças?",
    "Restart": "Reiniciar",
    "Not now!": "Agora não",
    "Failed to check updates. Check the console for more info": "Falha ao buscar atualizações. Veja o console para mais detalhes",
    "An unknown error occurred": "Ocorreu um erro desconhecido",
    "Oops!": "Ops!",
    "OK": "OK",
    "A THE CORD update is available!": "Há uma atualização do THE CORD!",
    "Click here to view the update": "Clique aqui para ver a atualização",
    "THE CORD has been updated!": "O THE CORD foi atualizado!",
    "Click here to restart": "Clique aqui para reiniciar",

    // ---- backup
    "Warning": "Atenção",
    "Importing a settings file will overwrite your current settings.": "Importar um arquivo de configurações substitui as configurações atuais.",
    "You can import and export your THE CORD settings as a JSON file.": "Você pode importar e exportar as configurações do THE CORD como um arquivo JSON.",
    "This allows you to easily transfer your settings to another device,": "Assim você leva suas configurações para outro dispositivo",
    "or recover your settings after reinstalling THE CORD or Discord.": "ou as recupera depois de reinstalar o THE CORD ou o Discord.",
    "Settings Export contains:": "A exportação contém:",
    "— Custom QuickCSS": "— QuickCSS personalizado",
    "— Theme Links": "— Links de temas",
    "— Plugin Settings": "— Configurações dos plugins",
    "Import Settings": "Importar configurações",
    "Export Settings": "Exportar configurações",

    // ---- notifications
    "Notifications": "Notificações",
    "Notification Settings": "Configurações de notificações",
    "Notification Style": "Estilo das notificações",
    "Only use Desktop notifications when Discord is not focused": "Notificações do sistema só quando o Discord não está em foco",
    "Always use Desktop notifications": "Sempre notificações do sistema",
    "Always use Vencord notifications": "Sempre notificações internas",
    "Desktop Notifications": "Notificações do sistema",
    ": Native Desktop notifications (like when you get a ping)": ": as notificações nativas do sistema (como quando alguém menciona você)",
    "Vencord Notifications": "Notificações internas",
    ": These are in-app notifications": ": aparecem dentro do Discord",
    "Notification Position": "Posição das notificações",
    "Top Right": "Canto superior direito",
    "Bottom Right": "Canto inferior direito",
    "Notification Timeout": "Duração das notificações",
    "Set to 0s to never automatically time out": "Defina 0s para que nunca sumam sozinhas",
    "Notification Log Limit": "Limite do registro de notificações",
    "The amount of notifications to save in the log until old ones are removed.": "Quantas notificações guardar no registro antes de apagar as antigas.",
    "Set to": "Defina",
    "to disable Notification log and": "para desativar o registro e",
    "to never automatically remove old Notifications": "para nunca apagar as antigas automaticamente",
    "Desktop Notification Permission denied": "Permissão para notificações do sistema negada",
    "You have denied Notification Permissions. Thus, Desktop notifications will not work!": "Você negou a permissão de notificações, então as notificações do sistema não vão funcionar!",
    "Clear Notification Log": "Limpar registro de notificações",
    "Do it!": "Pode limpar!",
    "Dismiss Notification": "Fechar notificação",

    // ---- plugins tab
    "Plugin Management": "Gerenciamento de plugins",
    "Press the cog wheel or info icon to get more info on a plugin": "Clique na engrenagem ou no ícone de informação para saber mais sobre um plugin",
    "Plugins with a cog wheel have settings you can modify!": "Plugins com engrenagem têm configurações que você pode alterar!",
    "Search for a plugin...": "Buscar um plugin...",
    "Filter by Type": "Filtrar por tipo",
    "Filter by Tags": "Filtrar por tags",
    "Show All": "Todos",
    "Show Enabled": "Ativados",
    "Show Disabled": "Desativados",
    "Show New": "Novos",
    "Show Favorites": "Favoritos",
    "Show API Plugins": "Plugins de API",
    "Show UserPlugins": "UserPlugins",
    "No plugins meet the search criteria.": "Nenhum plugin corresponde à busca.",
    "Are you looking for:": "Você procura:",
    "Restart required!": "É preciso reiniciar!",
    "The following plugins require a restart:": "Estes plugins exigem reinicialização:",
    "This plugin is required by:": "Este plugin é necessário para:",
    "This plugin is required for THE CORD to function.": "Este plugin é necessário para o funcionamento do THE CORD.",
    "Manage plugin UI elements": "Gerenciar elementos de interface dos plugins",
    "Chatbar Buttons": "Botões da barra de chat",
    "These are the buttons on the right side of the chat input bar": "São os botões à direita da caixa de texto do chat",
    "Message Popover Buttons": "Botões flutuantes das mensagens",
    "These are the floating buttons on the right when you hover over a message": "São os botões flutuantes à direita que aparecem ao passar o mouse sobre uma mensagem",
    "Required Plugins": "Plugins obrigatórios",
    "NEW": "NOVO",

    // ---- plugin modal
    "Authors": "Autores",
    "There are no settings for this plugin.": "Este plugin não tem configurações.",
    "View more info": "Mais informações",
    "View source code": "Ver código-fonte",
    "An error occurred while rendering this plugin's custom Info Component": "Ocorreu um erro ao exibir o painel de informações deste plugin",
    "Enter a value": "Digite um valor",
    "Enter a number": "Digite um número",
    "Select an option": "Escolha uma opção",
    "Invalid input provided": "Valor inválido",
    "Restart to apply changes!": "Reinicie para aplicar as mudanças!",

    // ---- Settings core plugin
    "Adds Settings UI and debug info": "Adiciona a tela de configurações e as informações de depuração",
    "Settings Location": "Posição das configurações",
    "Where to put the THE CORD settings section": "Onde colocar a seção de configurações do THE CORD",
    "At the very top": "Bem no topo",
    "Above the Nitro section": "Acima da seção Nitro",
    "Below the Nitro section": "Abaixo da seção Nitro",
    "Above Activity Settings": "Acima das configurações de atividade",
    "Below Activity Settings": "Abaixo das configurações de atividade",
    "At the very bottom": "Bem no fim",
    "Include Vencord Info When Copying": "Incluir informações do THE CORD ao copiar",
    "Also copy THE CORD info (THE CORD, Electron, Chromium) when clicking the version info in the bottom left area of the Settings page": "Copia também as informações do THE CORD (THE CORD, Electron, Chromium) ao clicar na versão no canto inferior esquerdo da página de configurações",
    "Disables Discord's analytics and crash reporting": "Desativa as estatísticas e os relatórios de falha do Discord",
    "Disable Analytics": "Desativar estatísticas",
    "Disable Discord's tracking (analytics/'science')": "Desativa o rastreamento do Discord (analytics/'science')",

    // ---- prompts
    "Restart Required": "Reinicialização necessária",
    "A restart is required to apply this change": "É preciso reiniciar para aplicar esta mudança",
    "Restart now": "Reiniciar agora",
    "Later!": "Depois",
    "Are you sure?": "Tem certeza?",
    "Nevermind": "Deixa pra lá",
    "Oh no!": "Ah, não!",

    // ---- themes
    "Theme Performance": "Desempenho dos temas",
    "Local Themes": "Temas locais",
    "Online Themes": "Temas online",
    "Open Themes Folder": "Abrir pasta de temas",
    "Load missing Themes": "Carregar temas ausentes",
    "Find Themes:": "Onde encontrar temas:",
    "BetterDiscord theme list": "lista de temas do BetterDiscord",
    "External Resources": "Recursos externos",
    "For security reasons, loading resources (styles, fonts, images, ...) from most sites is blocked.": "Por segurança, carregar recursos (estilos, fontes, imagens...) da maioria dos sites é bloqueado.",
    "Make sure all your assets are hosted on GitHub, GitLab, Codeberg, Imgur, Discord or Google Fonts.": "Mantenha todos os seus recursos no GitHub, GitLab, Codeberg, Imgur, Discord ou Google Fonts.",
    "If using the BD site, click on \"Download\" and place the downloaded .theme.css file into your themes folder.": "No site do BD, clique em \"Download\" e coloque o arquivo .theme.css baixado na sua pasta de temas.",
    "Paste links to css files here": "Cole aqui os links dos arquivos CSS",
    "One link per line": "Um link por linha",
    "Make sure to use direct links to files (raw or github.io)!": "Use links diretos para os arquivos (raw ou github.io)!",
    "You can prefix lines with @light or @dark to toggle them based on your Discord theme": "Você pode colocar @light ou @dark no início de uma linha para ativá-la só com aquele tema do Discord",
    "Enter Theme Links...": "Links de temas...",
    "Website": "Site",
    "Invalid or expired invite": "Convite inválido ou expirado",
    "Blocked Resources": "Recursos bloqueados",
    "Blocked URLs": "URLs bloqueadas",
    "Some images, styles, or fonts were blocked because they come from disallowed domains.": "Algumas imagens, estilos ou fontes foram bloqueados porque vêm de domínios não permitidos.",
    "It is highly recommended to move them to GitHub or Imgur. But you may also allow domains if you fully trust them.": "É muito recomendável movê-los para o GitHub ou o Imgur. Mas você também pode permitir domínios em que confia totalmente.",
};

const rules: Rule[] = [
    [/^There are (\d+) Updates$/, "Há $1 atualizações"],
    [/^This will permanently remove (\d+) notifications?\. This action cannot be undone\.$/, "Isto vai apagar $1 notificação(ões) para sempre. Não dá para desfazer."],
    [/^Failed to render the (.+) tab\. If this issue persists, try using the installer to reinstall!$/, "A aba $1 não carregou. Se o problema continuar, reinstale com o instalador!"],
    [/^(\d+) plugins? (?:require|requires) a restart$/, "$1 plugin(s) exigem reinicialização"],
];

export default { code: "pt-BR", name: "Português (Brasil)", strings, rules } satisfies LanguagePack;
