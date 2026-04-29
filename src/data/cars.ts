import type { Car } from "../types/car";

import suv1 from "../assets/suv1.jpg";
import suv2 from "../assets/suv2.jpg";
import suv3 from "../assets/suv3.jpg";
import suv4 from "../assets/4suv.jpg";
import suv5 from "../assets/5suv.jpg";
import suv6 from "../assets/6suv.jpg";
import suv7 from "../assets/7suv.jpg";
import suv8 from "../assets/8suv.jpg";
import suv9 from "../assets/9suv.jpg";
import suv10 from "../assets/10suv.jpg";

import sedan1 from "../assets/1sedan.jpg";
import sedan2 from "../assets/2sedan.jpg";
import sedan3 from "../assets/3sedan.jpg";
import sedan4 from "../assets/4sedan.jpg";
import sedan5 from "../assets/5sedan.jpg";
import sedan6 from "../assets/6sedan.jpg";
import sedan7 from "../assets/7sedan.jpg";
import sedan8 from "../assets/8sedan.jpg";
import sedan9 from "../assets/9sedan.jpg";
import sedan10 from "../assets/10sedan.jpg";

import hatchback1 from "../assets/1hatchback.jpg";
import hatchback2 from "../assets/2hatchback.jpg";
import hatchback3 from "../assets/3hatchback.jpg";
import hatchback4 from "../assets/4hatchback.jpg";
import hatchback5 from "../assets/5hatchback.jpg";
import hatchback6 from "../assets/6hatchback.jpg";
import hatchback7 from "../assets/7hatchback.jpg";
import hatchback8 from "../assets/8hatchback.jpg";
import hatchback9 from "../assets/9hatchback.jpg";
import hatchback10 from "../assets/10hatchback.jpg";

import electric1 from "../assets/1electric.jpg";
import electric2 from "../assets/2electric.jpg";
import electric3 from "../assets/3electric.jpg";
import electric4 from "../assets/4electric.jpg";
import electric5 from "../assets/5electric.jpg";
import electric6 from "../assets/6electric.jpg";
import electric7 from "../assets/7electric.jpg";
import electric8 from "../assets/8electric.jpg";
import electric9 from "../assets/9electric.jpg";
import electric10 from "../assets/10electric.jpg";

const suvImages = [suv1, suv2, suv3, suv4, suv5, suv6, suv7, suv8, suv9, suv10];
const sedanImages = [sedan1, sedan2, sedan3, sedan4, sedan5, sedan6, sedan7, sedan8, sedan9, sedan10];
const hatchbackImages = [hatchback1, hatchback2, hatchback3, hatchback4, hatchback5, hatchback6, hatchback7, hatchback8, hatchback9, hatchback10];
const electricImages = [electric1, electric2, electric3, electric4, electric5, electric6, electric7, electric8, electric9, electric10];

const suvNames = [
  "Apex Summit",
  "Terra Voyager",
  "Nova Ridge",
  "Orion Trail",
  "Atlas Pursuit",
  "Stratus Prime",
  "Cobalt Overland",
  "Pinnacle X",
  "Granite Ridge",
  "Sentinel LX",
];

const suvCars: Car[] = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  name: suvNames[i],
  brand: i % 2 ? "Nova Motors" : "TerraDrive",
  category: "SUV",
  price: 42000 + i * 1800,
  description: "Premium SUV with commanding road presence and smart safety systems.",
  images: [suvImages[i]],
  specs: {
    engine: "2.0L Turbo",
    mileage: "14 km/l",
    fuelType: "Petrol",
    transmission: "Automatic",
    seats: 7,
  },
}));


const sedanNames = [
  "Regalia Sovereign",
  "Luxora Meridian",
  "Imperial Glide",
  "Velaris Executive",
  "Monarch Elite",
  "Aureus Classic",
  "Camber Luxe",
  "Sable Executive",
  "Helios Crest",
  "Crownline S",
];

const sedanCars: Car[] = Array.from({ length: 10 }, (_, i) => ({
  id: i + 11,
  name: sedanNames[i],
  brand: i % 2 ? "Regalia" : "Luxora",
  category: "Sedan",
  price: 31000 + i * 1400,
  description: "Comfort-focused sedan with premium cabin and smooth highway cruising.",
  images: [sedanImages[i]],
  specs: {
    engine: "1.8L Turbo",
    mileage: "19 km/l",
    fuelType: "Hybrid",
    transmission: "Automatic",
    seats: 5,
  },
}));

const hatchbackNames = [
  "Metro Swift",
  "CitiQ Compact",
  "Urbanite One",
  "Breeze Hatch",
  "Nimble GT",
  "PocketRunner",
  "Vela Compact",
  "Orbit Hatch",
  "Pulse Mini",
  "Sprinter S",
];

const hatchbackCars: Car[] = Array.from({ length: 10 }, (_, i) => ({
  id: i + 21,
  name: hatchbackNames[i],
  brand: i % 2 ? "CityDrive" : "Metroline",
  category: "Hatchback",
  price: 18000 + i * 1000,
  description: "Efficient hatchback built for city life with compact premium styling.",
  images: [hatchbackImages[i]],
  specs: {
    engine: "1.2L i-VTEC",
    mileage: "22 km/l",
    fuelType: "Petrol",
    transmission: "Manual",
    seats: 5,
  },
}));

const electricNames = [
  "Volt Prime",
  "Electra Nova",
  "Neo Glide",
  "Aurora EV",
  "Zenith Spark",
  "Quantum Drive",
  "Pulse EV",
  "Eclipse R",
  "Arc Vector",
  "Helix EV",
];

const electricCars: Car[] = Array.from({ length: 10 }, (_, i) => ({
  id: i + 31,
  name: electricNames[i],
  brand: i % 2 ? "Electra" : "NeoEV",
  category: "Electric",
  price: 50000 + i * 2200,
  description: "Next-generation electric car with long range and ultra-fast charging.",
  images: [electricImages[i]],
  specs: {
    engine: "Dual Motor EV",
    mileage: "540 km/range",
    fuelType: "Electric",
    transmission: "Single Speed",
    seats: 5,
  },
}));

const mixedCars: Car[] = [];

for (let i = 0; i < 10; i += 1) {
  mixedCars.push(suvCars[i], sedanCars[i], hatchbackCars[i], electricCars[i]);
}

export const cars: Car[] = mixedCars;
