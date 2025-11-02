abstract class Shape {
  abstract getArea(): number;
}
export class Circle extends Shape {
  constructor(public radius: number) { super(); }
  getArea(): number { return Math.PI * this.radius * this.radius; }
}
console.log('Soru9:', new Circle(3).getArea());