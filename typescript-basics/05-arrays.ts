const browsers: string[] = ["Chrome", "Firefox"];

console.log("Initial browsers:", browsers);

browsers.push("Safari");

console.log("Updated browsers:", browsers);
console.log("Total browsers:", browsers.length);
console.log("Chrome available:", browsers.includes("Chrome"));

browsers.pop();

console.log("Final browsers:", browsers);
