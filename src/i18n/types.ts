/** Plural forms. en uses one/other; ru uses one/few/many(/other for fractions); az/tr use other. */
export interface Plural {
  one: string;
  few?: string;
  many?: string;
  other: string;
}

type IsPlural<V> = V extends { one: string; other: string } ? true : false;

/** The structural shape every locale must match exactly (same keys as English). */
export type Shape<T> = {
  [K in keyof T]: T[K] extends string ? string : IsPlural<T[K]> extends true ? Plural : Shape<T[K]>;
};

type Join<K extends string, P> = P extends string ? `${K}.${P}` : never;

/** All dot-separated leaf keys, e.g. "workout.finish". */
export type Paths<T> = {
  [K in keyof T & string]: T[K] extends string ? K : IsPlural<T[K]> extends true ? K : Join<K, Paths<T[K]>>;
}[keyof T & string];

export type Params = Record<string, string | number>;
