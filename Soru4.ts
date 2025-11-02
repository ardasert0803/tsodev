export function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
const user4 = { id: 1, name: 'Ada' };
console.log('Soru4:', getProperty(user4, 'name')); 