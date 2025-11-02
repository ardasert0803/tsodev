export function sum(...nums: number[]): number {
  return nums.reduce((acc, n) => acc + n, 0);
}

console.log('Soru8:', sum(1, 2, 3, 4)); 