
const appointmentForm = document.getElementById("appointmentForm");
const appointmentList = document.getElementById("appointmentList");

let appointments = JSON.parse(localStorage.getItem("appointments")) || [];

appointmentForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const customerName = document.getElementById("customerName").value;
    const phoneNumber = document.getElementById("phoneNumber").value;
    const service = document.getElementById("service").value;
    const appointmentDate = document.getElementById("appointmentDate").value;
    const appointmentTime = document.getElementById("appointmentTime").value;

    const appointment = {
        name: customerName,
        phone: phoneNumber,
        service: service,
        date: appointmentDate,
        time: appointmentTime,
        status: "Upcoming"
    };

    appointments.push(appointment);
    localStorage.setItem("appointments", JSON.stringify(appointments));

    displayAppointments();

    appointmentForm.reset();
});

function displayAppointments() {
    appointmentList.innerHTML = "";

    document.getElementById("totalAppointments").textContent = appointments.length;

document.getElementById("upcomingAppointments").textContent =
    appointments.filter(function(appointment) {
        return appointment.status === "Upcoming";
    }).length;

document.getElementById("completedAppointments").textContent =
    appointments.filter(function(appointment) {
        return appointment.status === "Completed";
    }).length;
    
    appointments.forEach(function(appointment, index) {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${appointment.name}</td>
            <td>${appointment.phone}</td>
            <td>${appointment.service}</td>
            <td>${appointment.date}</td>
            <td>${appointment.time}</td>
            <td>${appointment.status}</td>
            <td>
    <button onclick="completeAppointment(${index})">Complete</button>
    <button onclick="editAppointment(${index})">Edit</button>
<button onclick="deleteAppointment(${index})">Delete</button>
</td>
        `;

        appointmentList.appendChild(row);
    });
}

displayAppointments();

function deleteAppointment(index) {
    const answer = confirm("Are you sure you want to delete this appointment?");

    if (answer === false) {
        return;
    }

    appointments.splice(index, 1);

    localStorage.setItem("appointments", JSON.stringify(appointments));

    displayAppointments();
}

function completeAppointment(index) {
    appointments[index].status = "Completed";

    localStorage.setItem("appointments", JSON.stringify(appointments));

    displayAppointments();
}

function editAppointment(index) {
    const appointment = appointments[index];

    const name = prompt("Customer name:", appointment.name);
    if (name === null) return;

    const phone = prompt("Phone number:", appointment.phone);
    if (phone === null) return;

    const service = prompt("Service (Makeup or Lashes):", appointment.service);
    if (service === null) return;

    const date = prompt("Appointment date (YYYY-MM-DD):", appointment.date);
    if (date === null) return;

    const time = prompt("Appointment time:", appointment.time);
    if (time === null) return;

    appointment.name = name;
    appointment.phone = phone;
    appointment.service = service;
    appointment.date = date;
    appointment.time = time;

    localStorage.setItem("appointments", JSON.stringify(appointments));

    displayAppointments();
}