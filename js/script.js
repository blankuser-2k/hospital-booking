// script.js

// Data
const doctors = {
    "General Medicine": ["Dr. Smith", "Dr. Johnson"],
    "ENT": ["Dr. Lee", "Dr. Patel"],
    "Orthopedics": ["Dr. Brown", "Dr. Davis"],
    "Pediatrics": ["Dr. Wilson", "Dr. Garcia"]
};

// Utility functions
function getFromStorage(key) {
    return JSON.parse(localStorage.getItem(key)) || null;
}

function setToStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function generateToken() {
    const queue = getFromStorage('queue') || [];
    return queue.length + 1;
}

// Page specific scripts
document.addEventListener('DOMContentLoaded', function() {
    let page = window.location.pathname.split('/').pop();
    if (page === '') page = 'index.html';

    if (page === 'index.html') {
        const continueBtn = document.getElementById('continueBtn');
        const hospitalSelect = document.getElementById('hospitalSelect');

        continueBtn.addEventListener('click', function() {
            if (hospitalSelect.value) {
                setToStorage('selectedHospital', hospitalSelect.value);
                window.location.href = 'department.html';
            } else {
                alert('Please select a hospital.');
            }
        });
    }

    if (page === 'department.html') {
        const cards = document.querySelectorAll('.card');
        cards.forEach(card => {
            card.addEventListener('click', function() {
                const dept = this.dataset.dept;
                setToStorage('selectedDept', dept);
                window.location.href = 'doctor.html';
            });
        });
    }

    if (page === 'doctor.html') {
        const dept = getFromStorage('selectedDept');
        const doctorGrid = document.getElementById('doctorGrid');
        const deptTitle = document.getElementById('deptTitle');
        const continueBtn = document.getElementById('continueBtn');

        deptTitle.textContent = `Select Doctor - ${dept}`;
        doctors[dept].forEach(doctor => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `<h3>${doctor}</h3><p>${dept}</p>`;
            card.addEventListener('click', function() {
                setToStorage('selectedDoctor', doctor);
                continueBtn.style.display = 'block';
            });
            doctorGrid.appendChild(card);
        });

        continueBtn.addEventListener('click', function() {
            window.location.href = 'login.html';
        });
    }

    if (page === 'login.html') {
        const loginForm = document.getElementById('loginForm');
        const registerBtn = document.getElementById('registerBtn');
        const patients = getFromStorage('patients') || [];

        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const phone = document.getElementById('phone').value;
            const password = document.getElementById('password').value;
            const patient = patients.find(p => p.phone === phone && p.password === password);
            if (patient) {
                setToStorage('currentPatient', patient);
                // Generate token and add to queue
                const token = generateToken();
                const queue = getFromStorage('queue') || [];
                const selectedDept = getFromStorage('selectedDept');
                const selectedDoctor = getFromStorage('selectedDoctor');
                queue.push({ token, phone, dept: selectedDept, doctor: selectedDoctor });
                setToStorage('queue', queue);
                setToStorage('userToken', token);
                window.location.href = 'dashboard.html';
            } else {
                alert('Invalid credentials.');
            }
        });

        registerBtn.addEventListener('click', function() {
            const phone = document.getElementById('phone').value;
            const password = document.getElementById('password').value;
            if (phone && password) {
                patients.push({ phone, password });
                setToStorage('patients', patients);
                alert('Registered successfully. Please login.');
            } else {
                alert('Please fill all fields.');
            }
        });
    }

    if (page === 'dashboard.html') {
        const welcomeMsg = document.getElementById('welcomeMsg');
        const tokenNumber = document.getElementById('tokenNumber');
        const currentToken = document.getElementById('currentToken');
        const waitingPatients = document.getElementById('waitingPatients');
        const waitTime = document.getElementById('waitTime');
        const viewQueueBtn = document.getElementById('viewQueueBtn');

        const userToken = getFromStorage('userToken');
        const queue = getFromStorage('queue') || [];
        const current = getFromStorage('currentToken') || 0;
        const patient = getFromStorage('currentPatient');

        welcomeMsg.textContent = `Welcome, ${patient.phone}`;
        tokenNumber.textContent = userToken;
        currentToken.textContent = current;
        const ahead = userToken - current - 1;
        waitingPatients.textContent = ahead > 0 ? ahead : 0;
        waitTime.textContent = `${ahead > 0 ? ahead * 10 : 0} minutes`;

        viewQueueBtn.addEventListener('click', function() {
            window.location.href = 'queue.html';
        });
    }

    if (page === 'queue.html') {
        function updateQueue() {
            const current = getFromStorage('currentToken') || 0;
            const queue = getFromStorage('queue') || [];
            const currentPatient = queue.find(p => p.token === current);
            const next = queue.find(p => p.token === current + 1);

            document.getElementById('currentToken').textContent = current || 'None';
            document.getElementById('doctorName').textContent = currentPatient ? currentPatient.doctor : 'N/A';
            document.getElementById('department').textContent = currentPatient ? currentPatient.dept : 'N/A';
            document.getElementById('nextToken').textContent = next ? next.token : 'None';
        }

        updateQueue();
        setInterval(updateQueue, 5000); // Update every 5 seconds
    }

    if (page === 'admin.html') {
        const viewQueueBtn = document.getElementById('viewQueueBtn');
        const callNextBtn = document.getElementById('callNextBtn');
        const resetQueueBtn = document.getElementById('resetQueueBtn');
        const addDeptBtn = document.getElementById('addDeptBtn');

        viewQueueBtn.addEventListener('click', function() {
            window.location.href = 'queue.html';
        });

        callNextBtn.addEventListener('click', function() {
            const current = getFromStorage('currentToken') || 0;
            setToStorage('currentToken', current + 1);
            alert('Next patient called.');
        });

        resetQueueBtn.addEventListener('click', function() {
            setToStorage('queue', []);
            setToStorage('currentToken', 0);
            alert('Queue reset.');
        });

        addDeptBtn.addEventListener('click', function() {
            const newDept = prompt('Enter new department name:');
            if (newDept) {
                doctors[newDept] = [];
                alert('Department added.');
            }
        });
    }
});
