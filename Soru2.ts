type Car = { make: string; seats: number };
type Truck = { make: string; capacity: number };
type Vehicle = Car | Truck;

export function useVehicle(v: Vehicle): string {
  if ('seats' in v) {
    return `Car by ${v.make} with ${v.seats} seats`;
  } else {
    return `Truck by ${v.make} with ${v.capacity}kg capacity`;
  }
}
console.log('Soru2:', useVehicle({ make: 'BMW', seats: 4 }));
console.log('Soru2:', useVehicle({ make: 'Volvo', capacity: 3500 }));