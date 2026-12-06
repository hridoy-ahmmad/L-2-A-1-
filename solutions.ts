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
// Define an interface Course with the following properties:

// title (string)
// students (number)
// isPublished (boolean)
// Then, create a function getPopularCourses that accepts an array of Course objects and a minStudents number. The function should return a new array containing only the courses where isPublished is true and students is greater than or equal to minStudents.

// Requirements:
// Define the Course interface with the exact property names and types.
// Do not mutate the original array.
// // Sample Input:
// const courses = [
//   { title: "TypeScript Mastery", students: 120, isPublished: true },
//   { title: "Draft Course", students: 200, isPublished: false },
//   { title: "Basic HTML", students: 45, isPublished: true },
//   { title: "Next.js Pro", students: 85, isPublished: true }
// ];

// getPopularCourses(courses, 80);

// // Sample Output:
// [
//   { title: "TypeScript Mastery", students: 120, isPublished: true },
//   { title: "Next.js Pro", students: 85, isPublished: true }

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

const courses = [
  { title: "TypeScript Mastery", students: 120, isPublished: true },
  { title: "Draft Course", students: 200, isPublished: false },
  { title: "Basic HTML", students: 45, isPublished: true },
  { title: "Next.js Pro", students: 85, isPublished: true }
];
console.log(courses);
