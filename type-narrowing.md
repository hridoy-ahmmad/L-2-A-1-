# What is Type Narrowing in TypeScript? Provide practical examples using typeof, instanceof, and the in operator.

## Introduction

TypeScript-এ যখন কোনো ভেরিয়েবল একাধিক টাইপ (যেমন string | number) ধারণ করতে পারে, তখন নির্দিষ্ট কোনো টাইপের মেথড বা প্রপার্টি নিরাপদে ব্যবহার করার প্রক্রিয়াকে Type Narrowing বলে। এটি কোডের রানটাইম এরর প্রতিরোধ করতে সাহায্য করে।

## Detailed Explanation with Code Examples

### ১. typeof গার্ড

প্রিমিটিভ টাইপ (যেমন string, number, boolean) চেক করার জন্য এটি ব্যবহৃত হয়।

```typescript
function formatInput(value: string | number) {
  if (typeof value === "string") {
    return value.toUpperCase(); // এখানে value নিশ্চিতভাবে string
  }
  return value.toFixed(2); // এখানে value নিশ্চিতভাবে number
}

### **২. instanceof গার্ড**

কোনো অবজেক্ট নির্দিষ্ট কোনো ক্লাসের ইনস্ট্যান্স কি না, তা যাচাই করতে এটি ব্যবহৃত হয়।

class Car {
  drive() {
    console.log("গাড়ি চলছে...");
  }
}

class Bike {
  ride() {
    console.log("বাইক চলছে...");
  }
}

function startVehicle(vehicle: Car | Bike) {
  if (vehicle instanceof Car) {
    vehicle.drive();
  } else {
    vehicle.ride();
  }
}

 **৩. in অপারেটর**

কোনো অবজেক্টের ভেতরে নির্দিষ্ট কোনো প্রপার্টি আছে কি না, তা পরীক্ষা করার জন্য in অপারেটর ব্যবহৃত হয়।

type Admin = { name: string; permissions: string[] };
type User = { name: string; email: string };

function printInfo(person: Admin | User) {
  if ("permissions" in person) {
    console.log("Admin Permissions:", person.permissions);
  } else {
    console.log("User Email:", person.email);
  }
}

## **Conclusion**

সঠিকভাবে Type Narrowing ব্যবহার করলে TypeScript কম্পাইলার স্বয়ংক্রিয়ভাবে ভেরিয়েবলের সঠিক টাইপ বুঝতে পারে। এর ফলে ডেভেলপাররা নির্ভুল অটোকমপ্লিট সুবিধা পান এবং অ্যাপ্লিকেশন আরও নিরাপদ হয়।
