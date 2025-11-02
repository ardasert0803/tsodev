export class MathHelper {
  static PI = 3.14159;
  static calculateCircumference(r: number): number {
    return 2 * MathHelper.PI * r;
  }
}
console.log('Soru10:', MathHelper.calculateCircumference(2));