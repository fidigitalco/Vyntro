import type { Translation } from '../../en';

/** Data & backup settings screen. */
export const data: Translation['data'] = {
  title: 'Dados e backup',
  intro:
    'Seus dados ficam só neste dispositivo. Exporte um backup com frequência e guarde-o em um lugar seguro (Arquivos, iCloud Drive, Google Drive, e-mail).',
  backup: {
    section: 'Backup',
    export: 'Exportar backup',
    restore: 'Restaurar backup',
    note: 'Os backups incluem seu perfil, planos, treinos, medidas e diário alimentar. As fotos de progresso não são incluídas e ficam neste dispositivo.',
  },
  icloud: {
    section: 'Backup no iCloud',
    frequency: 'Backup automático',
    off: 'Desativado',
    daily: 'Diário',
    weekly: 'Semanal',
    monthly: 'Mensal',
    lastBackup: 'Último backup: {{date}}',
    never: 'Nenhum backup no iCloud ainda',
    backupNow: 'Fazer backup no iCloud agora',
    done: 'Salvo no iCloud Drive.',
    unavailable: 'Entre no iCloud e ative o iCloud Drive nos Ajustes do iOS para usar isto.',
    note: 'Os backups são salvos em Arquivos → iCloud Drive → FitFour, e os {{count}} mais recentes são mantidos. Eles são feitos quando você abre o app. Para restaurar, toque em “Restaurar backup” e escolha um arquivo dessa pasta.',
  },
  gdrive: {
    section: 'Backup no Google Drive',
    intro: 'Salve backups no seu próprio Google Drive. O FitFour só vê os arquivos que ele cria lá.',
    connect: 'Conectar Google Drive',
    connected: 'Google Drive conectado',
    connectedAs: 'Conectado: {{email}}',
    backupNow: 'Fazer backup no Google Drive agora',
    restore: 'Restaurar do Google Drive',
    done: 'Salvo no Google Drive.',
    noBackup: 'Ainda não há backup do FitFour no seu Google Drive.',
    disconnect: 'Desconectar',
    disconnectConfirm: {
      title: 'Desconectar o Google Drive?',
      message: 'Os backups automáticos no Google Drive param. Os backups que já estão no Drive continuam lá.',
    },
    note: 'Os backups são salvos na pasta “FitFour” do seu Google Drive, e os {{count}} mais recentes são mantidos. Eles são feitos quando você abre o app.',
  },
  csv: {
    section: 'Exportar planilha',
    workouts: 'Treinos',
    workoutsSubtitle: 'Todas as séries concluídas',
    bodyWeight: 'Peso corporal',
    foodDiary: 'Diário alimentar',
  },
  danger: {
    section: 'Zona de perigo',
    deleteAll: 'Excluir todos os dados',
  },
  restoreConfirm: {
    title: 'Restaurar este backup?',
    message:
      'De {{date}}: {{workouts}} treinos, {{plans}} planos, {{weighIns}} pesagens, {{foodEntries}} registros de alimentos.\n\nIsso substitui todos os dados atuais deste dispositivo (as fotos de progresso são mantidas).',
    confirm: 'Substituir meus dados',
  },
  restored: {
    title: 'Restaurado',
    message: 'Seus dados foram restaurados.',
  },
  wipeConfirm: {
    title: 'Excluir todos os dados?',
    message:
      'Exclui seu perfil, treinos, planos, medidas, fotos e diário alimentar deste dispositivo. Não dá para desfazer. Considere exportar um backup antes.',
    confirm: 'Excluir tudo',
  },
};
