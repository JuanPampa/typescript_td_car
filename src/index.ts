import { Car } from "./models/Car";
import { Driver } from "./models/Driver";
import { Race } from "./models/Race";

const car1 = new Car("F1-75", "Ferrari", "red", 2022);
const car2 = new Car("W13", "Mercedes", "black", 2022);

const driver1 = new Driver("Charles Leclerc", 5, car1);
const driver2 = new Driver("Lewis Hamilton", 15, car2);

const race = new Race<Driver>(5000);

race.addParticipant(driver1);
race.addParticipant(driver2);

race.startRace();