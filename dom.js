// 1. getElementById() and textContent
function changeMessage() {
    let x = document.getElementById("heading");
    x.textContent = "Welcome to KLEF";
}

// 2. innerHTML
function changeHTML() {
    let x = document.getElementById("heading");
    x.innerHTML = "<i>Welcome to JavaScript</i>";
}

// 3. innerText
function changeInnerText() {
    let x = document.getElementById("heading");
    x.innerText = "Learning DOM API";
}

// 4. Changing CSS style
function changeStyle() {
    let x = document.getElementById("heading");

    x.style.color = "blue";
    x.style.backgroundColor = "yellow";
    x.style.fontSize = "30px";
}

// 5. createElement() and appendChild()
function addElement() {
    let para = document.createElement("p");
    para.textContent = "Welcome Students!";

    document.getElementById("container")
        .appendChild(para);
}

// 6. remove() method
function deleteElement() {
    let container = document.getElementById("container");
    let para = container.querySelector("p");

    if (para) {
        para.remove();
    }
}

// 7. removeChild() method
function deleteHeading() {
    let heading = document.getElementById("heading");

    if (heading) {
        heading.parentNode.removeChild(heading);
    }
}