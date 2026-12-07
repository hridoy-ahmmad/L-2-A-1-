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

// Problem 4:
const concatenateArrays = <T>(...arrays: T[][]): T[] => {
  let result: T[] = [];

  for (const array of arrays) {
    result = result.concat(array);
  }
  return result;
};

// Problem 5:

interface Course {
  title: string;
  students: number;
  isPublished: boolean;
}

const getPopularCourses = (
  courses: Course[],
  minStudents: number,
): Course[] => {
  const popularCourses = courses.filter((course) => {
    if (course.isPublished === true && course.students >= minStudents) {
      return true;
    } else {
      return false;
    }
  });
  return popularCourses;
};

//  Problem 6:

const pluckValues = <T, K extends keyof T>(items: T[], key: K): T[K][] => {
  return items.map((item) => item[key]);
};

// Problem 7:

class Employee {
  protected name: string;
  private baseSalary: number;

  constructor(name: string, baseSalary: number) {
    this.name = name;
    this.baseSalary = baseSalary;
  }

  getDetails(): string {
    const details = `Employee: ${this.name}, Base Salary: ${this.baseSalary}`;

    return details;
  }
}

class Manager extends Employee {
  private department: string;
  constructor(name: string, baseSalary: number, department: string) {
    super(name, baseSalary);

    this.department = department;
  }
  getRoleInfo(): string {
    const roleInfo = `Manager of ${this.department}: ${this.name}`;

    return roleInfo;
  }
}
// Problem 8:

const validateAgeAsync = async (age: number): Promise<string> => {
  return new Promise((resolve, reject) => {
    if (age >= 18) {
      setTimeout(() => {
        resolve("Access Granted");
      }, 100);
    } else {
      reject(new Error("Access Denied: Must be 18 or older"));
    }
  });
};
