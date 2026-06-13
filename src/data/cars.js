import inventory from "./inventory.json";

export const cars = inventory.map((vehicle) => ({
  ...vehicle,
  fuel: vehicle.fuelType,
  mileage: vehicle.kmDriven,
  image: vehicle.images[0],
  body: vehicle.bodyType,
  featured: true,
}));

export const brands = [...new Set(cars.map((car) => car.brand))].sort();
export const fuelTypes = [...new Set(cars.map((car) => car.fuelType))].sort();

export const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
