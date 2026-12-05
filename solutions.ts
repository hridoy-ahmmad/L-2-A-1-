// Problem-1
// Create a function multiplyValue that accepts a number value and an optional number multiplier.
// If multiplier is provided, return value multiplied by multiplier.
// If multiplier is not provided (undefined), return value multiplied by 2 by default.

const multiplyValue = (value: number, multiplier: number = 2) => {
  return value * multiplier;
};

// Problem 2:
// Create a function processInput that accepts a value which may be a string, number, or boolean, and returns a formatted result based on the value's type:

// If the input is a string → trim any leading/trailing spaces and return it in lowercase.
// If the input is a number → return the number multiplied by 10.
// If the input is a boolean → return "Active" if true, or "Inactive" if false.

const processInput = (value: string | number | boolean) => {
  if (typeof value === "string") {
    return value.trim().toLocaleLowerCase();
  } else if (typeof value === "number") {
    return value * 10;
  } else {
    return value ? "Active" : "Inactive";
  }
};
