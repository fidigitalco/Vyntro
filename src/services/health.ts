import type { TKey } from '../i18n';
import Constants from 'expo-constants';
import { Platform } from 'react-native';
import type { HealthWeightSample } from '../domain/healthSync';

/**
 * Health platform integration behind a small interface. Apple Health is used
 * only on iOS dev/production builds (HealthKit is not in Expo Go). Android
 * Health Connect can be added later as another implementation.
 * The core app never depends on this.
 */
export interface HealthService {
  readonly available: boolean;
  readonly platformName: string;
  readonly unavailableReason: TKey | null;
  /** Shows the system permission sheet. Resolves true if the sheet was handled (not whether every type was granted). */
  requestAccess(): Promise<boolean>;
  /** `activityType`: an HKWorkoutActivityType raw value (see HEALTH_ACTIVITY). */
  saveWorkout(start: Date, end: Date, activityType: number): Promise<void>;
  saveBodyWeight(kg: number, date: Date): Promise<void>;
  readBodyWeights(since: Date): Promise<HealthWeightSample[]>;
}

class UnavailableHealth implements HealthService {
  readonly available = false;
  constructor(
    readonly platformName: string,
    readonly unavailableReason: TKey,
  ) {}
  async requestAccess() {
    return false;
  }
  async saveWorkout() {}
  async saveBodyWeight() {}
  async readBodyWeights() {
    return [];
  }
}

const BODY_MASS = 'HKQuantityTypeIdentifierBodyMass' as const;
const WORKOUT = 'HKWorkoutTypeIdentifier' as const;

class AppleHealth implements HealthService {
  readonly available = true;
  readonly platformName = 'Apple Health';
  readonly unavailableReason = null;
  constructor(private readonly hk: any) {}

  async requestAccess() {
    return this.hk.requestAuthorization({ toShare: [WORKOUT, BODY_MASS], toRead: [BODY_MASS] });
  }

  async saveWorkout(start: Date, end: Date, activityType: number) {
    await this.hk.saveWorkoutSample(activityType, [], start, end, undefined, { HKWasUserEntered: false });
  }

  async saveBodyWeight(kg: number, date: Date) {
    await this.hk.saveQuantitySample(BODY_MASS, 'kg', kg, date, date);
  }

  async readBodyWeights(since: Date): Promise<HealthWeightSample[]> {
    const samples: readonly any[] = await this.hk.queryQuantitySamples(BODY_MASS, {
      limit: 0,
      unit: 'kg',
      ascending: true,
      filter: { date: { startDate: since } },
    });
    const bundleId = Constants.expoConfig?.ios?.bundleIdentifier;
    return samples.map((s) => ({
      date: new Date(s.startDate),
      kg: Number(s.quantity),
      fromThisApp: !!bundleId && s.sourceRevision?.source?.bundleIdentifier === bundleId,
    }));
  }
}

function createHealth(): HealthService {
  if (Platform.OS !== 'ios') {
    return new UnavailableHealth('Health Connect', 'errors.healthAndroid');
  }
  if (Constants.executionEnvironment === 'storeClient') {
    return new UnavailableHealth('Apple Health', 'errors.healthExpoGo');
  }
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports -- optional native module
    const hk = require('@kingstinct/react-native-healthkit');
    if (!hk?.isHealthDataAvailable?.()) return new UnavailableHealth('Apple Health', 'errors.healthNoData');
    return new AppleHealth(hk);
  } catch {
    return new UnavailableHealth('Apple Health', 'errors.healthUnavailable');
  }
}

export const health: HealthService = createHealth();
