type User7 = { id: number; name: string; email?: string };

export function updateUser(
  user: User7,
  patch: Partial<User7>
): Readonly<User7> {
  const updated = { ...user, ...patch };
  return Object.freeze(updated);
}
const u7 = updateUser({ id: 1, name: 'Ada' }, { email: 'a@b.com' });
console.log('Soru7:', u7);