import type { Translation } from '../../en';

/** Apple Health settings screen. */
export const health: Translation['health'] = {
  subtitle: '可选，默认关闭',
  connect: '连接 {{platform}}',
  connectDescription: '在 FitFour 和 Apple 健康之间同步训练和体重。',
  whatToSync: '同步内容',
  saveWorkouts: {
    title: '保存训练',
    description: '已完成的训练将以“力量训练”保存，包含开始和结束时间。',
  },
  saveWeight: {
    title: '保存体重',
    description: '你在 FitFour 中记录的体重也会保存到 Apple 健康。',
  },
  readWeight: {
    title: '读取体重',
    description: '导入来自智能体重秤或其他应用的称重数据（每天一条）。',
  },
  importNow: '立即导入体重',
  lastImport: '上次导入：{{date}}',
  notImported: '尚未导入。',
  checkedOnOpen: '打开应用时也会检查新的称重数据。',
  privacySection: '隐私',
  privacyText:
    '健康数据只在此设备上的 FitFour 和 Apple 健康之间传输，绝不会上传、出售或用于广告。关闭后将停止同步；已在 Apple 健康中的数据会保留，可在“健康”App 中管理。',
  openHealthSettings: '打开“健康”App 设置',
  alerts: {
    connectedTitle: '已连接 Apple 健康',
    importedDays: {
      one: '已导入 {{count}} 天的称重数据。',
      other: '已导入 {{count}} 天的称重数据。',
    },
    manageAccess: '你可以随时在“健康”App → 个人资料 → App → FitFour 中更改 FitFour 可读写的内容。',
    couldNotConnect: '无法连接',
    importFinished: '导入完成',
    importedNewDays: {
      one: '已导入 {{count}} 天新的称重数据。',
      other: '已导入 {{count}} 天新的称重数据。',
    },
    noNewWeighIns: '没有发现新的称重数据。你已在 FitFour 中记录的日期保持不变。',
    importFailed: '导入失败',
  },
};
