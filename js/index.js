function fakeHandleSubscribe() {
  const randomValue = Math.random();

  if (randomValue < 0.5) {
    return "success";
  }

  return "error";
}
const form = document.querySelector("[data-js=form]");
const button = document.querySelector("[data-js=button]");

button.addEventListener("click", () => {
  form.className = "";
  const result = fakeHandleSubscribe(); // result is either "error" or "success"

  if (result === "success") {
    form.classList.add("form--success");
  } else {
    form.classList.add("form--error");
  }
});

const test = "abcd";

if (test === "1234") {
  console.log("this is displayed because condition was true");
} else {
  console.log("this is displayed because condition was false");
}

const gt = 10 > 5;
const lt = 10 < 20;
const gte = 10 >= 10;
const lte = 10 <= 10;
const eq = 10 === 10;
const not = !false;

if (gt) {
  console.log("is greater");
}

console.log("more code...");

// control flow
if (!gt) {
  console.log("first");
} else if (lt) {
  console.log("second");
} else {
  console.log("third");
}

const testValue = 0;

if (testValue) {
  // type casting!
  console.log("was truthy");
} else {
  console.log("was falsy");
}
