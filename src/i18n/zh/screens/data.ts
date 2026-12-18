import type { Translation } from '../../en';

/** Data & backup settings screen. */
export const data: Translation['data'] = {
  title: '数据与备份',
  intro: '你的数据只保存在此设备上。请定期导出备份，并存放在安全的地方（文件、iCloud 云盘、Google 云端硬盘、邮件）。',
  backup: {
    section: '备份',
    export: '导出备份',
    restore: '从备份恢复',
    note: '备份包含你的个人资料、计划、训练、围度和饮食日记。进度照片不包含在内，会保留在此设备上。',
  },
  icloud: {
    section: 'iCloud 备份',
    frequency: '自动备份',
    off: '关闭',
    daily: '每天',
    weekly: '每周',
    monthly: '每月',
    lastBackup: '上次备份：{{date}}',
    never: '尚无 iCloud 备份',
    backupNow: '立即备份到 iCloud',
    done: '已保存到 iCloud 云盘。',
    unavailable: '请在 iOS 设置中登录 iCloud 并开启 iCloud 云盘后使用。',
    note: '备份保存在“文件 → iCloud 云盘 → FitFour”中，保留最新的 {{count}} 个。备份在打开应用时执行。如需恢复，请点按“从备份恢复”，并从该文件夹选择文件。',
  },
  gdrive: {
    section: 'Google 云端硬盘备份',
    intro: '将备份保存到你自己的 Google 云端硬盘。FitFour 只能看到它在那里创建的文件。',
    connect: '连接 Google 云端硬盘',
    connected: '已连接 Google 云端硬盘',
    connectedAs: '已连接：{{email}}',
    backupNow: '立即备份到 Google 云端硬盘',
    restore: '从 Google 云端硬盘恢复',
    done: '已保存到 Google 云端硬盘。',
    noBackup: '你的 Google 云端硬盘中还没有 FitFour 备份。',
    disconnect: '断开连接',
    disconnectConfirm: {
      title: '断开 Google 云端硬盘？',
      message: '将停止自动备份到 Google 云端硬盘。已在云端硬盘中的备份会保留。',
    },
    note: '备份保存在你 Google 云端硬盘的“FitFour”文件夹中，保留最新的 {{count}} 个。备份在打开应用时执行。',
  },
  csv: {
    section: '表格导出',
    workouts: '训练',
    workoutsSubtitle: '每个已完成的组',
    bodyWeight: '体重',
    foodDiary: '饮食日记',
  },
  danger: {
    section: '危险操作',
    deleteAll: '删除所有数据',
  },
  restoreConfirm: {
    title: '恢复此备份？',
    message:
      '来自 {{date}}：{{workouts}} 次训练、{{plans}} 个计划、{{weighIns}} 次称重、{{foodEntries}} 条饮食记录。\n\n这将替换此设备上的所有现有数据（进度照片会保留）。',
    confirm: '替换我的数据',
  },
  restored: {
    title: '已恢复',
    message: '你的数据已恢复。',
  },
  wipeConfirm: {
    title: '删除所有数据？',
    message: '将从此设备删除你的个人资料、训练、计划、围度、照片和饮食日记。此操作无法撤销。建议先导出备份。',
    confirm: '全部删除',
  },
};
