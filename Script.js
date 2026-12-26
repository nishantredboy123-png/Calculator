const display = document.getElementById("display");

let first = null;
let operator = null;
let fresh = true;

function num(n) {
    if (fresh || display.value === "Error") {
        display.value = n === "." ? "0." : n;
        fresh = false;
    } else if (n !== "." || !display.value.includes(".")) {
        display.value = display.value === "0" && n !== "."
            ? n : display.value + n;
    }
}

function clearAll() {
    display.value = "0";
    first = null;
    operator = null;
    fresh = true;
}

function deleteLast() {
    if (fresh) return;
    display.value = display.value.slice(0, -1) || "0";
    if (display.value === "-") display.value = "0";
}

function percent() {
    if (display.value === "Error") return;
    display.value = String(Number(display.value) / 100);
    fresh = false;
}

function op(o) {
    if (operator && !fresh) calculate();
    if (display.value === "Error") return;

    first = Number(display.value);
    operator = o;
    fresh = true;
}

function calculate() {
    if (first === null || !operator || fresh) return;

    const second = Number(display.value);
    let result;

    switch (operator) {
        case "+":
            result = first + second;
            break;
        case "-":
            result = first - second;
            break;
        case "*":
            result = first * second;
            break;
        case "/":
            result = second === 0 ? NaN : first / second;
            break;
    }

    display.value = Number.isFinite(result)
        ? String(Number(result.toPrecision(12)))
        : "Error";

    first = null;
    operator = null;
    fresh = true;
}
