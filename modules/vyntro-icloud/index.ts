import { requireOptionalNativeModule } from 'expo';

interface VyntroICloudModule {
  isAvailable(): boolean;
  writeBackupAsync(name: string, contents: string, prefix: string, keep: number): Promise<string>;
}

/** Null on Android, web and in tests (the native module is iOS only). */
export default requireOptionalNativeModule<VyntroICloudModule>('VyntroICloud');
