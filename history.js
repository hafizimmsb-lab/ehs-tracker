function renderHistory() {
    const validated = JSON.parse(localStorage.getItem("validated") || "[]");
    const container = document.getElementById("historyCards");
    container.innerHTML = "";
    validated.forEach((item, index) => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `<strong>${item.name}</strong><br>Location: ${item.location}<br>
            Month: <input type="month" value="${item.month}" onchange="editDate(${index}, this.value)">
            <br><button onclick="undoItem(${index})">Undo</button>`;
        container.appendChild(card);
    });
}

function undoItem(index) {
    const validated = JSON.parse(localStorage.getItem("validated") || "[]");
    const items = JSON.parse(localStorage.getItem("items") || "[]");
    items.push(validated[index]);
    validated.splice(index, 1);
    localStorage.setItem("items", JSON.stringify(items));
    localStorage.setItem("validated", JSON.stringify(validated));
    renderHistory();
}

function editDate(index, newDate) {
    const validated = JSON.parse(localStorage.getItem("validated") || "[]");
    validated[index].month = newDate;
    localStorage.setItem("validated", JSON.stringify(validated));
}

renderHistory();
