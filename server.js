const express = require("express");
const cors = require("cors");
const { getConnection } = require("./db");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

/* Get Patients */
app.get("/patients", async (req, res) => {
    const conn = await getConnection();
    const result = await conn.execute("SELECT * FROM PATIENT");
    await conn.close();
    res.json(result.rows.map(r => ({
        ID: r[0], NAME: r[1], AGE: r[2]
    })));
});

/* Add Patient */
app.post("/patients", async (req, res) => {
    const { name, age } = req.body;
    const conn = await getConnection();

    await conn.execute(
        "INSERT INTO PATIENT(NAME, AGE) VALUES(:n, :a)",
        [name, age],
        { autoCommit: true }
    );

    await conn.close();
    res.send("Inserted");
});

/* Book Appointment using Procedure */
app.post("/appointments", async (req, res) => {
    const { patient_id, doctor_id, date } = req.body;

    const conn = await getConnection();

    await conn.execute(
        `BEGIN BOOK_APPOINTMENT(:p, :d, TO_DATE(:dt,'YYYY-MM-DD')); END;`,
        [patient_id, doctor_id, date],
        { autoCommit: true }
    );

    await conn.close();
    res.send("Booked");
});

app.listen(3000, () => console.log("Server running on 3000"));
