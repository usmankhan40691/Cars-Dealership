import type { Car, CarCategory } from "../types/car";

export function filterCars(cars: Car[], searchTerm: string, category: CarCategory) {
  const query = searchTerm.toLowerCase().trim();

  return cars.filter((car) => {
    const categoryMatch = category === "All" || car.category === category;
    const searchMatch =
      query.length === 0 ||
      car.name.toLowerCase().includes(query) ||
      car.brand.toLowerCase().includes(query) ||
      car.price.toString().includes(query);
    return categoryMatch && searchMatch;
  });
}
