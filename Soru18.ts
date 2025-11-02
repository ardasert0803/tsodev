export type LastParameter<T> =
  T extends (...args: infer P) => any
    ? P extends [...infer _, infer L] ? L : never
    : never;