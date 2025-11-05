export const addCar = async (cars, newCar) => {
  await new Promise((r) => setTimeout(r, 300));
  const id = Math.max(...cars.map((c) => c.id)) + 1;
  return [...cars, { id, ...newCar }];
};

export const removeCar = async (cars, id) => {
  await new Promise((r) => setTimeout(r, 300));
  return cars.filter((c) => c.id !== id);
};
