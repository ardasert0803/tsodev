
type Merge<A, B> = {
  [K in keyof A | keyof B]: K extends keyof B
    ? B[K]
    : K extends keyof A
      ? A[K]
      : never
};
//Burası ayrı

export type ParseRouteParams<S extends string> =
  S extends `${infer _Start}/:${infer P}/${infer Rest}`
    ? Merge<{ [K in P]: string }, ParseRouteParams<`/${Rest}`>>
    : S extends `${infer _Start}/:${infer P}`
      ? { [K in P]: string }
      : {};