const API = "http://localhost:3000";

async function addPatient() {
    const name = document.getElementById("pname").value;
    const age = document.getElementById("page").value;

    await fetch(API + "/patients", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, age })
    });

    loadPatients();
}

async function loadPatients() {
    const res = await fetch(API + "/patients");
    const data = await res.json();

    const ul = document.getElementById("patients");
    ul.innerHTML = "";

    data.forEach(p => {
        ul.innerHTML += `<li>${p.NAME} (${p.AGE})</li>`;
    });
}

async function bookAppointment() {
    const patient_id = pid.value;
    const doctor_id = did.value;
    const date = document.getElementById("date").value;

    await fetch(API + "/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ patient_id, doctor_id, date })
    });

    alert("Appointment booked");
}

loadPatients();
