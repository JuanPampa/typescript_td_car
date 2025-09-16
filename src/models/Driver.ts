import { Car } from "./Car";

export interface IDriver {
  name: string;
  experience: number;
  car?: Car;
}

export class Driver implements IDriver {
  constructor(
    public name: string,
    public experience: number,
    public car?: Car
  ) {}

  assignCar(car: Car): void {
    this.car = car;
    console.log(`${this.name} conduit désormais une ${car.brand} ${car.model}`);
  }
}