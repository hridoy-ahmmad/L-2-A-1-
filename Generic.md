# How do Generics work in TypeScript, and how do they help when working with asynchronous Promise<T> responses?

## Introduction

TypeScript-এ Generics একটি গুরুত্বপূর্ণ কনসেপ্ট, যা একই ফাংশনকে বিভিন্ন Data Type-এর সঙ্গে কাজ করার সুযোগ দেয়। এর ফলে কোড পুনরায় ব্যবহার করা যায় এবং Type Safety বজায় থাকে। অন্যদিকে, Promise ব্যবহার করা হয় Asynchronous কাজের ফলাফল পরিচালনা করতে। Generics এবং Promise একসঙ্গে ব্যবহার করলে বিভিন্ন ধরনের Asynchronous Data সহজে পরিচালনা করা যায়।

## Detailed Explanation with Code Examples

Generics-এ T একটি Type Parameter, যা Data Type-এর Placeholder হিসেবে কাজ করে। ফাংশন কল করার সময় TypeScript বুঝতে পারে T কোন Data Type হবে।

```typescript
const getValue = <T>(value: T): T => {
  return value;
};

const numberValue = getValue<number>(100);
const stringValue = getValue<string>("Hello");

## Conclusion
Generics কোডকে Reusable এবং Type-safe করে। Promise Asynchronous কাজের ফলাফল পরিচালনা করে। এই দুটি একসঙ্গে ব্যবহার করলে বিভিন্ন ধরনের Asynchronous Data সহজে পরিচালনা করা যায়। তাই TypeScript-এ দক্ষতা অর্জনের জন্য Generics এবং Promise<T> সম্পর্কে পরিষ্কার ধারণা থাকা প্রয়োজন।