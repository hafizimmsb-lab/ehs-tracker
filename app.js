document.getElementById("itemForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const name = document.getElementById("itemName").value;
    const location = document.getElementById("itemLocation").value;
    const month = document.getElementById("itemMonth").value;
    const item = { name, location, month };
    const items = JSON.parse(localStorage.getItem("items") || "[]");
    items.push(item);
    localStorage.setItem("items", JSON.stringify(items));
    renderItems();
    this.reset();
});

document.getElementById("searchLocation").addEventListener("input", renderItems);

function renderItems() {
    const items = JSON.parse(localStorage.getItem("items") || "[]");
    const search = document.getElementById("searchLocation").value.toLowerCase();
    const container = document.getElementById("itemCards");
    container.innerHTML = "";
    items.forEach((item, index) => {
        if (item.location.toLowerCase().includes(search)) {
            const card = document.createElement("div");
            card.className = "card";
            card.innerHTML = `<strong>${item.name}</strong><br>Location: ${item.location}<br>Month: ${item.month}<br><button onclick="validateItem(${index})">Validate</button>`;
            container.appendChild(card);
        }
    });
}

function validateItem(index) {
    const items = JSON.parse(localStorage.getItem("items") || "[]");
    const validated = JSON.parse(localStorage.getItem("validated") || "[]");
    validated.push(items[index]);
    items.splice(index, 1);
    localStorage.setItem("items", JSON.stringify(items));
    localStorage.setItem("validated", JSON.stringify(validated));
    renderItems();
}

renderItems();
