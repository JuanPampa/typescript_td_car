export type CarColor = "red" | "blue" | "black" | "white" | "yellow";

export interface ICar {
  model: string;
  brand: string;
  color: CarColor;
  year: number;
  speed: number;
  started: boolean;
}

export class Car implements ICar {
  constructor(
    public model: string,
    public brand: string,
    public color: CarColor,
    public year: number,
    private _speed: number = 0,
    private _started: boolean = false
  ) {}

  // Getter et Setter pour speed
  get speed(): number {
    return this._speed;
  }

  set speed(value: number) {
    if (value < 0) throw new Error("La vitesse ne peut pas être négative !");
    this._speed = value;
  }

  get started(): boolean {
    return this._started;
  }

  start(): void {
    this._started = true;
    console.log(`${this.brand} ${this.model} a démarré !`);
  }

  stop(): void {
    this._started = false;
    this._speed = 0;
    console.log(`${this.brand} ${this.model} est arrêté.`);
  }

  accelerate(value: number): void {
    if (!this._started) {
      console.log("La voiture doit être démarrée avant d'accélérer !");
      return;
    }
    this.speed += value;
    console.log(`${this.brand} ${this.model} roule à ${this.speed} km/h`);
  }
}