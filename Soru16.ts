type Brand<T, U extends string> = T & { readonly __brand: U };

export type UserID = Brand<string, 'UserID'>;
export type PostID = Brand<string, 'PostID'>;