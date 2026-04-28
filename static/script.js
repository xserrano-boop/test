let display = document.getElementById("display");

function appendNumber(num) {
    if (display.value === "0" && num !== ".") {
        display.value = num;
    } else if (num === "." && display.value.includes(".")) {
        return;
    } else {
        display.value += num;
    }
}

function appendOperator(op) {
    if (display.value === "") return;
    display.value += op;
}

function clearDisplay() {
    display.value = "0";
}

function backspace() {
    if (display.value.length > 0) {
        display.value = display.value.slice(0, -1) || "0";
    }
}

async function calculate() {
    const expression = display.value;
    
    if (expression === "" || expression === "0") return;

    try {
        const response = await fetch("/api/calc", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ expression: expression }),
        });

        const data = await response.json();
        
        if (data.error) {
            display.value = "Error";
        } else {
            display.value = data.result;
        }
    } catch (error) {
        display.value = "Error";
        console.error("Error:", error);
    }
}

// Allow Enter key to calculate
document.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        calculate();
    } else if (e.key === "Backspace") {
        backspace();
    } else if (e.key === "c" || e.key === "C") {
        clearDisplay();
    } else if (!isNaN(e.key) || ["+", "-", "*", "/", "."].includes(e.key)) {
        if (e.key === "*") {
            appendOperator("*");
        } else {
            appendNumber(e.key);
        }
    }
});
