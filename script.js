// =====================================================
// MEDIQUEUE
// =====================================================


// =========================
// DOM SELECTION
// =========================

const noteform =
    document.querySelector("#noteForm");

const patientName =
    document.querySelector("#patientName");

const phone =
    document.querySelector("#phone");

const doctor =
    document.querySelector("#doctor");

const appointmentDate =
    document.querySelector("#appointmentDate");

const appointmentTime =
    document.querySelector("#appointmentTime");

const reason =
    document.querySelector("#reason");


const addNote =
    document.querySelector("#addNote");

const closeNote =
    document.querySelector("#closeNote");

const formContainer =
    document.querySelector(".modal");

const cardPage =
    document.querySelector("#cardPage");

const notesContainer =
    document.querySelector("#notesContainer");

const upbtn =
    document.querySelector("#upbtn");

const downbtn =
    document.querySelector("#downbtn");


// =========================
// SAVE APPOINTMENT
// =========================

function saveToLocalStorage(obj) {

    let appointments =
        JSON.parse(
            localStorage.getItem("appointments")
        ) || [];

    appointments.push(obj);

    localStorage.setItem(
        "appointments",
        JSON.stringify(appointments)
    );
}


// =========================
// GENERATE QUEUE NUMBER
// =========================

function getQueueNumber() {

    let appointments =
        JSON.parse(
            localStorage.getItem("appointments")
        ) || [];

    return appointments.length + 1;
}


// =========================
// OPEN FORM
// =========================

addNote.addEventListener(
    "click",
    function () {

        cardPage.style.display = "none";

        formContainer.style.display = "flex";

    }
);


// =========================
// CLOSE FORM
// =========================

closeNote.addEventListener(
    "click",
    function () {

        formContainer.style.display = "none";

        cardPage.style.display = "block";

        noteform.reset();

    }
);


// =========================
// CREATE APPOINTMENT
// =========================

noteform.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        // Get selected priority

        const selectedPriority =
            document.querySelector(
                'input[name="priority"]:checked'
            );


        // =========================
        // VALIDATION
        // =========================

        if (
            patientName.value.trim() === "" ||
            phone.value.trim() === "" ||
            doctor.value === "" ||
            appointmentDate.value === "" ||
            appointmentTime.value === "" ||
            reason.value.trim() === "" ||
            !selectedPriority
        ) {

            alert(
                "Please fill all the fields"
            );

            return;
        }


        // =========================
        // PHONE VALIDATION
        // =========================

        if (
            phone.value.trim().length !== 10
        ) {

            alert(
                "Enter a valid 10 digit phone number"
            );

            return;
        }


        // =========================
        // CREATE APPOINTMENT
        // =========================

        const appointment = {

            id:
                Date.now(),

            queueNumber:
                getQueueNumber(),

            patient:
                patientName.value.trim(),

            phone:
                phone.value.trim(),

            doctor:
                doctor.value,

            date:
                appointmentDate.value,

            time:
                appointmentTime.value,

            reason:
                reason.value.trim(),

            priority:
                selectedPriority.value,

            status:
                "waiting"

        };


        // =========================
        // SAVE
        // =========================

        saveToLocalStorage(
            appointment
        );


        alert(
            `Appointment booked!\nQueue Number: #${appointment.queueNumber}`
        );


        // =========================
        // RESET
        // =========================

        noteform.reset();


        // =========================
        // SHOW CARDS
        // =========================

        formContainer.style.display =
            "none";

        cardPage.style.display =
            "block";


        showCards();

    }
);


// =====================================================
// SHOW CARDS
// =====================================================

function showCards(appointments) {

    if (!appointments) {

        appointments =
            JSON.parse(
                localStorage.getItem(
                    "appointments"
                )
            ) || [];

    }


    // Clear old cards

    notesContainer.innerHTML = "";


    appointments.forEach(
        function (appointment) {


            // =========================
            // CARD
            // =========================

            const card =
                document.createElement("div");

            card.classList.add(
                "note-card"
            );


            // =========================
            // QUEUE NUMBER
            // =========================

            const queue =
                document.createElement("span");

            queue.classList.add(
                "queue-number"
            );

            queue.textContent =
                `QUEUE #${appointment.queueNumber}`;


            // =========================
            // PATIENT NAME
            // =========================

            const h3 =
                document.createElement("h3");

            h3.textContent =
                appointment.patient;


            // =========================
            // DOCTOR
            // =========================

            const doctorInfo =
                createInfo(
                    "Doctor",
                    appointment.doctor
                );


            // =========================
            // DATE
            // =========================

            const dateInfo =
                createInfo(
                    "Date",
                    appointment.date
                );


            // =========================
            // TIME
            // =========================

            const timeInfo =
                createInfo(
                    "Time",
                    appointment.time
                );


            // =========================
            // REASON
            // =========================

            const reasonInfo =
                createInfo(
                    "Reason",
                    appointment.reason
                );


            // =========================
            // PHONE
            // =========================

            const phoneInfo =
                createInfo(
                    "Phone",
                    appointment.phone
                );


            // =========================
            // PRIORITY
            // =========================

            const priority =
                document.createElement("div");

            priority.classList.add(
                "priority",
                appointment.priority
            );

            priority.textContent =
                appointment.priority === "urgent"
                    ? "● URGENT"
                    : "● NORMAL";


            // =========================
            // STATUS
            // =========================

            const status =
                document.createElement("span");

            status.classList.add(
                "status-badge",
                `status-${appointment.status}`
            );


            const statusNames = {

                waiting: "Waiting",

                confirmed: "Confirmed",

                consultation:
                    "In Consultation",

                completed:
                    "Completed"

            };


            status.textContent =
                statusNames[
                    appointment.status
                ] || appointment.status;


            // =========================
            // ACTIONS
            // =========================

            const actions =
                document.createElement("div");

            actions.classList.add(
                "note-actions"
            );


            // =========================
            // ACTION BUTTON
            // =========================

            const primaryButton =
                document.createElement("button");

            primaryButton.classList.add(
                "primary-btn"
            );


            if (
                appointment.status ===
                "waiting"
            ) {

                primaryButton.textContent =
                    "Call Patient";

            }

            else if (
                appointment.status ===
                "confirmed"
            ) {

                primaryButton.textContent =
                    "Start Consultation";

            }

            else if (
                appointment.status ===
                "consultation"
            ) {

                primaryButton.textContent =
                    "Complete";

            }

            else {

                primaryButton.textContent =
                    "Completed";

                primaryButton.disabled =
                    true;

            }


            // =========================
            // PRIMARY ACTION
            // =========================

            primaryButton.addEventListener(
                "click",
                function () {

                    if (
                        appointment.status ===
                        "waiting"
                    ) {

                        appointment.status =
                            "confirmed";

                    }

                    else if (
                        appointment.status ===
                        "confirmed"
                    ) {

                        appointment.status =
                            "consultation";

                    }

                    else if (
                        appointment.status ===
                        "consultation"
                    ) {

                        appointment.status =
                            "completed";

                    }


                    updateStorage(
                        appointments
                    );

                }
            );


            // =========================
            // CANCEL BUTTON
            // =========================

            const cancelButton =
                document.createElement("button");

            cancelButton.classList.add(
                "danger-btn"
            );

            cancelButton.textContent =
                "Cancel";


            cancelButton.addEventListener(
                "click",
                function () {

                    const confirmCancel =
                        confirm(
                            "Cancel this appointment?"
                        );


                    if (!confirmCancel) {
                        return;
                    }


                    let allAppointments =
                        JSON.parse(
                            localStorage.getItem(
                                "appointments"
                            )
                        ) || [];


                    allAppointments =
                        allAppointments.filter(
                            function (item) {

                                return (
                                    item.id !==
                                    appointment.id
                                );

                            }
                        );


                    localStorage.setItem(
                        "appointments",
                        JSON.stringify(
                            allAppointments
                        )
                    );


                    showCards();

                }
            );


            // =========================
            // ADD EVERYTHING
            // =========================

            actions.appendChild(
                primaryButton
            );

            actions.appendChild(
                cancelButton
            );


            card.appendChild(queue);

            card.appendChild(h3);

            card.appendChild(doctorInfo);

            card.appendChild(dateInfo);

            card.appendChild(timeInfo);

            card.appendChild(reasonInfo);

            card.appendChild(phoneInfo);

            card.appendChild(priority);

            card.appendChild(status);

            card.appendChild(actions);


            notesContainer.appendChild(
                card
            );

        }
    );


    updateStack();

}


// =====================================================
// CREATE INFO ROW
// =====================================================

function createInfo(
    label,
    value
) {

    const info =
        document.createElement("div");

    info.classList.add(
        "note-info"
    );


    const labelElement =
        document.createElement("span");

    labelElement.textContent =
        label;


    const valueElement =
        document.createElement("span");

    valueElement.textContent =
        value;


    info.appendChild(
        labelElement
    );

    info.appendChild(
        valueElement
    );


    return info;
}


// =====================================================
// UPDATE STORAGE
// =====================================================

function updateStorage(
    appointments
) {

    localStorage.setItem(
        "appointments",
        JSON.stringify(
            appointments
        )
    );


    showCards(
        appointments
    );

}


// =====================================================
// STACK
// =====================================================

function updateStack() {

    const cards =
        notesContainer.querySelectorAll(
            ".note-card"
        );


    cards.forEach(
        function (card, index) {

            const layer =
                Math.min(index, 2);


            if (layer === 0) {

                card.style.zIndex = 3;

                card.style.transform =
                    "translateY(0px) scale(1)";

                card.style.opacity =
                    "1";

            }

            else if (layer === 1) {

                card.style.zIndex = 2;

                card.style.transform =
                    "translateY(10px) scale(.98)";

                card.style.opacity =
                    ".9";

            }

            else {

                card.style.zIndex = 1;

                card.style.transform =
                    "translateY(20px) scale(.96)";

                card.style.opacity =
                    ".7";

            }

        }
    );

}


// =====================================================
// UP BUTTON
// =====================================================

upbtn.addEventListener(
    "click",
    function () {

        const lastChild =
            notesContainer.lastElementChild;


        if (lastChild) {

            notesContainer.insertBefore(
                lastChild,
                notesContainer.firstElementChild
            );

            updateStack();

        }

    }
);


// =====================================================
// DOWN BUTTON
// =====================================================

downbtn.addEventListener(
    "click",
    function () {

        const firstChild =
            notesContainer.firstElementChild;


        if (firstChild) {

            notesContainer.appendChild(
                firstChild
            );

            updateStack();

        }

    }
);


// =====================================================
// STATUS FILTERS
// =====================================================

const indicators =
    document.querySelectorAll(
        ".indicator"
    );


indicators.forEach(
    function (indicator) {

        indicator.addEventListener(
            "click",
            function () {

                const selectedStatus =
                    indicator.dataset.status;


                const allAppointments =
                    JSON.parse(
                        localStorage.getItem(
                            "appointments"
                        )
                    ) || [];


                const filtered =
                    allAppointments.filter(
                        function (appointment) {

                            return (
                                appointment.status ===
                                selectedStatus
                            );

                        }
                    );


                showCards(
                    filtered
                );

            }
        );

    }
);


// =====================================================
// LOAD SAVED APPOINTMENTS
// =====================================================

showCards();