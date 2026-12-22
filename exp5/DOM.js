"use strict";
let button = document.getElementById("btn");
let message = document.getElementById("msg");
button.addEventListener("click", () => {
    message.textContent = "Hello! TypeScript DOM";
});
