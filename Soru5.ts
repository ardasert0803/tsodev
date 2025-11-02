type User = { id: number; name: string };
const users: User[] = [
  { id: 1, name: 'Ada' },
  { id: 2, name: 'Alan' },
  { id: 3, name: 'Ada' },
];
export function search(id: number): User | undefined;
export function search(name: string): User[];
export function search(arg: number | string): User | User[] | undefined {
  if (typeof arg === 'number') {
    return users.find(u => u.id === arg);
  }
  return users.filter(u => u.name === arg);
}
console.log('Soru5 by id:', search(2));
console.log('Soru5 by name:', search('Ada'));