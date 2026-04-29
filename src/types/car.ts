export type CarCategory = "All" | "SUV" | "Sedan" | "Hatchback" | "Electric";

export interface Car {
  id: number;
  name: string;
  brand: string;
  category: Exclude<CarCategory, "All">;
  price: number;
  description: string;
  images: string[];
  specs: {
    engine: string;
    mileage: string;
    fuelType: string;
    transmission: string;
    seats: number;
  };
}
