// Soru 1:
export function mergeArrays<T, U>(a: T[], b: U[]): (T | U)[] {
  return [...a, ...b];
}

const m1 = mergeArrays([1, 2], ['a', 'b']);
console.log('Soru1:', m1); 



