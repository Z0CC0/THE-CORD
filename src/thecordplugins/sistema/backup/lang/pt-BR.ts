/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../../lingua/types";

/** Brazilian Portuguese strings of the backup part of the Sistema plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Backup of settings and data to a folder or a git repository, and Discord updates only after you confirm": "Backup de configurações e dados em uma pasta ou em um repositório git, e atualizações do Discord só depois da sua confirmação",

    // option titles and descriptions
    "Automatic backup": "Backup automático",
    "Back up by itself: a few minutes after you change a setting (at most once an hour), and when Discord starts if the last backup is old. Nothing happens until you choose a folder": "Faz o backup sozinho: alguns minutos depois de você mudar uma configuração (no máximo uma vez por hora) e ao iniciar o Discord se o último backup for antigo. Nada acontece até você escolher uma pasta",
    "Days before a backup is old": "Dias até um backup ser antigo",
    "When Discord starts, back up if the last backup is older than this many days": "Ao iniciar o Discord, fazer backup se o último tiver mais do que esse número de dias",
    "Send to the repository": "Enviar ao repositório",
    "After each backup, also send it to the git repository (push). Off: the backup is only recorded in the folder": "Depois de cada backup, enviá-lo também ao repositório git (push). Desligado: o backup só fica registrado na pasta",
    "Include keys and passwords": "Incluir chaves e senhas",
    "Also save the keys and passwords of other services kept in the plugins' options (for example the DeepL key). Warning: a remote repository will then hold them, and whoever can read it can use them. Off: they stay out, and a restore keeps the ones already on the PC": "Salvar também as chaves e senhas de outros serviços guardadas nas opções dos plugins (por exemplo a chave do DeepL). Atenção: um repositório remoto passará a contê-las, e quem puder lê-lo poderá usá-las. Desligado: ficam de fora, e a restauração mantém as que já estão no PC",
    "Include large data": "Incluir dados grandes",
    "Also save the data entries bigger than the limit below (for example many saved images)": "Salvar também os dados maiores que o limite abaixo (por exemplo muitas imagens salvas)",
    "Size limit of a data entry (MB)": "Limite de tamanho de um dado (MB)",
    "Data entries bigger than this are left out unless the option above is on. GitHub refuses files over 100 MB": "Dados maiores que isso ficam de fora, a menos que a opção acima esteja ligada. O GitHub recusa arquivos acima de 100 MB",
    "Include Rivela's logs": "Incluir os registros do Rivela",
    "Also save the messages and events logged by the Rivela plugin. They are private conversations and can be large. The attachment files it saved are never included": "Salvar também as mensagens e os eventos registrados pelo plugin Rivela. São conversas privadas e podem ser grandes. Os arquivos de anexos que ele salvou nunca são incluídos",

    // panel
    "Backup": "Backup",
    "Saves which plugins are on, every option, your QuickCSS, your theme files and the plugins' data (GIF folders and the like) in a folder you choose, and in a git repository if you want. After reinstalling you choose that folder again, or download the repository, and restore.": "Salva quais plugins estão ligados, todas as opções, seu QuickCSS, seus arquivos de temas e os dados dos plugins (pastas de GIF e afins) em uma pasta que você escolhe e, se quiser, em um repositório git. Depois de reinstalar, você escolhe essa pasta de novo, ou baixa o repositório, e restaura.",
    "Folder": "Pasta",
    "No folder chosen yet. Nothing is backed up until you choose one.": "Nenhuma pasta escolhida ainda. Nada é salvo até você escolher uma.",
    "Choose folder": "Escolher pasta",
    "Open folder": "Abrir pasta",
    "Stop using this folder": "Parar de usar esta pasta",
    "Git repository (optional)": "Repositório git (opcional)",
    "Save address": "Salvar endereço",
    "Use a private repository: a public one would show your settings to anyone. Signing in is done by git itself, with what is already set up on this PC: THE CORD never asks for a password.": "Use um repositório privado: um público mostraria suas configurações a qualquer pessoa. O login é feito pelo próprio git, com o que já está configurado neste PC: o THE CORD nunca pede senha.",
    "Git was not found on this PC. Install it from git-scm.com to use a repository. The folder works without it.": "O git não foi encontrado neste PC. Instale-o em git-scm.com para usar um repositório. A pasta funciona sem ele.",
    "This folder is a git repository.": "Esta pasta é um repositório git.",
    "Last backup": "Último backup",
    "No backup yet.": "Nenhum backup ainda.",
    "The last backup failed.": "O último backup falhou.",
    "Automatic": "Automático",
    "Nothing had changed since the backup before it.": "Nada tinha mudado desde o backup anterior.",

    // what git did
    "Git was not found on this PC, so nothing was recorded or sent. The files in the folder are a complete backup all the same.": "O git não foi encontrado neste PC, então nada foi registrado nem enviado. Os arquivos na pasta são um backup completo mesmo assim.",
    "Git did not answer in time: it may be waiting for you to sign in. Open a terminal in the folder and run \"git push\" once. The files in the folder are a complete backup all the same.": "O git não respondeu a tempo: talvez esteja esperando você fazer login. Abra um terminal na pasta e execute \"git push\" uma vez. Os arquivos na pasta são um backup completo mesmo assim.",
    "Sending to the repository failed. The files in the folder are a complete backup all the same. This is what git said:": "O envio ao repositório falhou. Os arquivos na pasta são um backup completo mesmo assim. Isto foi o que o git disse:",
    "Git could not get the latest version from the repository. Nothing was changed. This is what git said:": "O git não conseguiu obter a versão mais recente do repositório. Nada foi alterado. Isto foi o que o git disse:",
    "Git could not download the repository. This is what git said:": "O git não conseguiu baixar o repositório. Isto foi o que o git disse:",
    "Git could not record the backup. The files in the folder are a complete backup all the same. This is what git said:": "O git não conseguiu registrar o backup. Os arquivos na pasta são um backup completo mesmo assim. Isto foi o que o git disse:",
    "Sent to the repository.": "Enviado ao repositório.",
    "The repository already had everything.": "O repositório já tinha tudo.",
    "Recorded in the repository on this PC, not sent: sending is switched off.": "Registrado no repositório neste PC, não enviado: o envio está desligado.",
    "Recorded in the repository on this PC. It has no address to send to yet.": "Registrado no repositório neste PC. Ele ainda não tem um endereço para onde enviar.",

    // messages
    "Another backup or restore is still running. Try again in a moment.": "Outro backup ou restauração ainda está em andamento. Tente de novo em instantes.",
    "Choose the backup folder first.": "Escolha primeiro a pasta do backup.",
    "The backup could not be written.": "Não foi possível gravar o backup.",
    "OK": "OK",

    // restore
    "Written on": "Gravado em",
    "THE CORD version": "Versão do THE CORD",
    "Plugins with settings": "Plugins com configurações",
    "Plugins switched on": "Plugins ligados",
    "Data entries": "Dados dos plugins",
    "Theme files": "Arquivos de temas",
    "Messages of Rivela's log": "Mensagens do registro do Rivela",
    "What will be replaced": "O que será substituído",
    "All the settings of THE CORD and of its plugins, and your QuickCSS.": "Todas as configurações do THE CORD e dos seus plugins, e o seu QuickCSS.",
    "The data entries of the backup. Entries that are on this PC but not in the backup stay as they are.": "Os dados contidos no backup. Os que estão neste PC mas não no backup ficam como estão.",
    "Theme files with the same name.": "Os arquivos de temas com o mesmo nome.",
    "Rivela's messages are added to its log: none is deleted.": "As mensagens do Rivela são adicionadas ao registro dele: nenhuma é apagada.",
    "This backup holds keys and passwords of other services: they replace the ones on this PC.": "Este backup contém chaves e senhas de outros serviços: elas substituem as deste PC.",
    "Keys and passwords of other services are not in this backup: the ones on this PC are kept.": "As chaves e senhas de outros serviços não estão neste backup: as deste PC são mantidas.",
    "A copy of what is replaced is saved first, so you can undo the restore.": "Antes, uma cópia do que será substituído é salva, para que você possa desfazer a restauração.",
    "Restore": "Restaurar",
    "There is no saved copy to go back to.": "Não há nenhuma cópia salva para a qual voltar.",
    "There is no backup in this folder.": "Não há nenhum backup nesta pasta.",
    "The list of files of the backup (manifest.json) cannot be read. Nothing was changed.": "A lista de arquivos do backup (manifest.json) não pode ser lida. Nada foi alterado.",
    "This backup was written by a newer version of THE CORD. Update THE CORD first, then restore. Nothing was changed.": "Este backup foi gravado por uma versão mais recente do THE CORD. Atualize o THE CORD primeiro e depois restaure. Nada foi alterado.",
    "Some files of the backup are missing or were changed after it was written, so it was not restored. Nothing was changed.": "Alguns arquivos do backup estão faltando ou foram alterados depois de gravados, então ele não foi restaurado. Nada foi alterado.",
    "Restored, but some entries could not be put back": "Restaurado, mas alguns dados não puderam ser recolocados",
    "Restore complete": "Restauração concluída",
    "Keys and passwords kept from this PC": "Chaves e senhas mantidas deste PC",
    "Restart Discord now: until then the running plugins can write their old data over what was restored.": "Reinicie o Discord agora: até lá, os plugins em execução podem gravar seus dados antigos por cima do que foi restaurado.",
    "Restart now": "Reiniciar agora",
    "Later": "Depois",
    "Go back to the copy saved before the last restore?": "Voltar à cópia salva antes da última restauração?",
    "Restore this backup?": "Restaurar este backup?",
    "Cancel": "Cancelar",
    "Restoring...": "Restaurando...",
    "Restore failed": "A restauração falhou",
    "The restore stopped before it was complete.": "A restauração parou antes de terminar.",

    // restore from a git address
    "Git could not download the repository.": "O git não conseguiu baixar o repositório.",
    "That folder already has files in it. Choose an empty folder.": "Essa pasta já contém arquivos. Escolha uma pasta vazia.",
    "That folder is inside THE CORD's own data folder, which a reinstall can wipe. Choose another one.": "Essa pasta fica dentro da pasta de dados do THE CORD, que uma reinstalação pode apagar. Escolha outra.",
    "The repository could not be downloaded.": "Não foi possível baixar o repositório.",
    "Restore from a git address": "Restaurar de um endereço git",
    "Choose folder and download": "Escolher pasta e baixar",
    "Type the address of the repository that holds your backup. Next you choose an empty folder: the repository is downloaded there and that folder becomes your backup folder.": "Digite o endereço do repositório que contém o seu backup. Em seguida você escolhe uma pasta vazia: o repositório é baixado ali e essa pasta passa a ser a sua pasta de backup.",
    "Downloading the repository...": "Baixando o repositório...",

    // panel: progress and results
    "Loading...": "Carregando...",
    "Something went wrong.": "Algo deu errado.",
    "Waiting for you to choose a folder...": "Aguardando você escolher uma pasta...",
    "The folder could not be used.": "Não foi possível usar a pasta.",
    "Saving the address...": "Salvando o endereço...",
    "Address saved.": "Endereço salvo.",
    "Address removed.": "Endereço removido.",
    "Backing up...": "Fazendo backup...",
    "The backup is in the folder, but git had a problem: see the panel.": "O backup está na pasta, mas o git teve um problema: veja o painel.",
    "Nothing had changed since the last backup.": "Nada tinha mudado desde o último backup.",
    "Backup done.": "Backup concluído.",
    "Checking the backup...": "Verificando o backup...",
    "Asking git for the latest version...": "Pedindo ao git a versão mais recente...",
    "Git could not get the latest version from the repository.": "O git não conseguiu obter a versão mais recente do repositório.",
    "Saving...": "Salvando...",
    "Back up now": "Fazer backup agora",
    "Restore from the folder": "Restaurar da pasta",
    "Pull and restore": "Baixar a versão mais recente e restaurar",
    "Undo the last restore": "Desfazer a última restauração",
    "The backup writes files and runs git, so it only works in the desktop app.": "O backup grava arquivos e executa o git, então só funciona no aplicativo para desktop.",

    // repository address problems
    "Type the address of the repository first.": "Digite primeiro o endereço do repositório.",
    "The address is too long.": "O endereço é longo demais.",
    "The address cannot start with a dash.": "O endereço não pode começar com um hífen.",
    "The address cannot contain spaces.": "O endereço não pode conter espaços.",
    "Only addresses that start with https:// or look like git@host:path are accepted.": "Só são aceitos endereços que começam com https:// ou no formato git@host:caminho.",
    "The address contains a user name, password or token: remove it. Git signs in by itself, with what is already set up on this PC.": "O endereço contém um nome de usuário, senha ou token: remova-o. O git faz o login sozinho, com o que já está configurado neste PC.",
    "The server name in the address is not valid.": "O nome do servidor no endereço não é válido.",
    "The part of the address after the server name is not valid.": "A parte do endereço depois do nome do servidor não é válida.",

    // automatic backup
    "The automatic backup failed. Open the settings of the Sistema plugin to see why.": "O backup automático falhou. Abra as configurações do plugin Sistema para ver o motivo.",
};

/** Texts with a number in them. */
const rules: Rule[] = [
    [/^(\d+) files, (.+)$/, "$1 arquivos, $2"],
    [/^(\d+) data entries were left out \(too large, private or impossible to save\)\. The list is in manifest\.json\.$/, "$1 dados ficaram de fora (grandes demais, privados ou impossíveis de salvar). A lista está em manifest.json."],
];

export default { strings, rules } satisfies PluginStrings;
