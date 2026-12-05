// Problem-1
const multiplyValue = (value: number, multiplier: number = 2): number => {
  return value * multiplier;
};

// Problem 2:
const processInput = (
  value: string | number | boolean,
): string | number | boolean => {
  if (typeof value === "string") {
    return value.trim().toLocaleLowerCase();
  } else if (typeof value === "number") {
    return value * 10;
  } else {
    return value ? "Active" : "Inactive";
  }
};

// Problem 3:
const formatCoordinate = (
  coordinate: readonly [number, number, string],
): string => {
  const [latitude, longitude, locationName] = coordinate;
  return `Location: ${locationName} (${latitude}, ${longitude})`;
};
