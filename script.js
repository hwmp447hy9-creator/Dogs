let data = JSON.parse(localStorage.getItem("dogs")) || {
    Fajr: { shower: null, vet: null, vaccine: null, notes: [], vacNotes: [] },
    Jabal: { shower: null, vet: null, vaccine: null, notes: [], vacNotes: [] }
};

function save() {
    localStorage.setItem("dogs", JSON.stringify(data));
}

function today() {
    return new Date().toISOString().split("T")[0];
}

function currentDog() {
    return localStorage.getItem("selectedDog") || "Fajr";
}

function addShower() {
    let dog = document.getElementById("dog").value;
    data[dog].shower = today();
    save();
    alert("Shower saved");
}

function addVet() {
    let dog = document.getElementById("dog").value;
    data[dog].vet = today();
    save();
    alert("Vet visit saved");
}

function addNote() {
    let dog = document.getElementById("dog").value;
    let note = document.getElementById("note").value;
    if (!note) return;
    data[dog].notes.push(today() + " - " + note);
    save();
    document.getElementById("note").value = "";
}

function showStatus() {
    let dog = document.getElementById("dog").value;
    let d = data[dog];
    output.textContent =
        `Dog: ${dog}\n\n` +
        `Shower: ${d.shower}\n` +
        `Vet: ${d.vet}\n` +
        `Vaccine: ${d.vaccine}\n\n` +
        `Notes:\n${d.notes.join("\n") || "None"}`;
}

function openVaccine() {
    let dog = document.getElementById("dog").value;
    localStorage.setItem("selectedDog", dog);
    window.location.href = "vaccine.html";
}

/* -------- Vaccine Page -------- */

if (document.getElementById("dogName")) {
    let dog = currentDog();
    document.getElementById("dogName").innerText = "Dog: " + dog;
    document.getElementById("lastVaccine").innerText =
        "Last Vaccine: " + (data[dog].vaccine || "Never");
}

function addVaccine() {
    let dog = currentDog();
    data[dog].vaccine = today();
    save();
    document.getElementById("lastVaccine").innerText =
        "Last Vaccine: " + data[dog].vaccine;
    alert("Vaccine saved");
}

function saveVacNote() {
    let dog = currentDog();
    let note = document.getElementById("vacNote").value;
    if (!note) return;
    data[dog].vacNotes.push(today() + " - " + note);
    save();
    document.getElementById("vacNote").value = "";
}

function goBack() {
    window.location.href = "index.html";
}
