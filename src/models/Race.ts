import { Driver } from "./Driver";

export class Race<T extends Driver> {
  private participants: T[] = [];

  constructor(private distance: number = 1000) {} // distance en mètres

  addParticipant(driver: T): void {
    this.participants.push(driver);
  }

  startRace(): void {
    console.log("🏁 La course commence !");
    const progress: Map<T, number> = new Map();

    this.participants.forEach((driver) => {
      if (driver.car) {
        driver.car.start();
        progress.set(driver, 0);
      } else {
        console.log(`${driver.name} n'a pas de voiture et ne participera pas.`);
      }
    });

    let winner: T | null = null;

    while (!winner) {
      for (const driver of this.participants) {
        const car = driver.car;
        if (!car) continue;

        const accel = Math.floor(Math.random() * 40) + 10;
        car.accelerate(accel);

        const distanceParcourue = (car.speed * 1000) / 3600 * 10; // en mètres
        const newTotal = (progress.get(driver) || 0) + distanceParcourue;
        progress.set(driver, newTotal);

        console.log(
          `🚗 ${driver.name} a parcouru ${newTotal.toFixed(1)}m (${car.speed} km/h)`
        );

        if (newTotal >= this.distance) {
          winner = driver;
          break;
        }
      }
    }

    console.log(`🏆 ${winner!.name} a gagné la course après avoir franchi ${this.distance}m !`);
  }
}