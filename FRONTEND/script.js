document.getElementById("predictForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const attendance = parseInt(document.getElementById("attendance").value);
    const marks = parseInt(document.getElementById("marks").value);
    const assignments = parseInt(document.getElementById("assignments").value);
    const hours = parseInt(document.getElementById("hours").value);

    try {
        const res = await fetch("http://localhost:4000/api/students/predict", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, attendance, marks, assignments, hours })
        });

        const data = await res.json();

        document.getElementById("performance").textContent = data.performance;
        document.getElementById("intervention").textContent = data.intervention;
        document.getElementById("result").classList.remove("hidden");

    } catch (err) {
        console.error(err);
        alert("Error predicting performance. Make sure backend is running!");
    }
});