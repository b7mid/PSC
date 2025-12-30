const API_BASE = "http://localhost:3000";

// =======================
// BMI Calculator
// =======================
async function calculateBMI() {
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);

    if (!weight || !height) return alert('Please enter weight and height');

    const res = await fetch(`${API_BASE}/bmi`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ weight, height })
    });
    const data = await res.json();

    document.getElementById('bmiResult').innerText = 
        `BMI: ${data.bmi}, Category: ${data.category}, Advice: ${data.advice}`;
}

// =======================
// Register User
// =======================
async function registerUser() {
    const name = document.getElementById('name').value;
    const age = parseInt(document.getElementById('age').value);
    const gender = document.getElementById('gender').value;
    const height = parseFloat(document.getElementById('heightUser').value);
    const weight = parseFloat(document.getElementById('weightUser').value);
    const goal = document.getElementById('goal').value;

    if (!name || !age || !gender || !height || !weight || !goal)
        return alert('Please fill all fields');

    const res = await fetch(`${API_BASE}/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, age, gender, height, weight, goal })
    });
    const data = await res.json();

    document.getElementById('userResult').innerText = 
        `User Registered: ${data.name}, BMI: ${data.bmi}, Category: ${data.category}`;

    getUsers(); // Refresh list
}

// =======================
// Users CRUD
// =======================
async function getUsers() {
    const res = await fetch(`${API_BASE}/users`);
    const users = await res.json();
    const list = document.getElementById('usersList');
    list.innerHTML = '';

    users.forEach(user => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${user.name} - BMI: ${user.bmi} (${user.category})</span>
            <span>
                <button onclick="editUser('${user._id}')">Update</button>
                <button onclick="deleteUser('${user._id}')">Delete</button>
            </span>
        `;
        list.appendChild(li);
    });
}

async function deleteUser(id) {
    if (!confirm('Are you sure you want to delete this user?')) return;
    await fetch(`${API_BASE}/users/${id}`, { method: 'DELETE' });
    getUsers();
}

async function editUser(id) {
    const weight = parseFloat(prompt('Enter new weight (kg):'));
    const height = parseFloat(prompt('Enter new height (m):'));
    const goal = prompt('Enter new goal (Gain, Lose, Maintain):');
    if (!weight || !height || !goal) return alert('All fields are required');

    await fetch(`${API_BASE}/users/${id}`, {
        method: 'PUT',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ weight, height, goal })
    });
    getUsers();
}

// =======================
// Meal Plans
// =======================
async function loadMealPlans() {
    const categories = ['Underweight', 'Normal weight', 'Overweight', 'Obese'];
    const list = document.getElementById('mealPlansList');
    list.innerHTML = '';

    for (const cat of categories) {
        const res = await fetch(`${API_BASE}/users/mealplan/${cat}`);
        if (res.ok) {
            const plan = await res.json();
            const li = document.createElement('li');
            li.innerText = `${cat}: ${plan.plan}`;
            list.appendChild(li);
        }
    }
}

// =======================
// Charities
// =======================
async function loadCharities() {
    const res = await fetch(`${API_BASE}/users/charities`);
    const charities = await res.json();
    const list = document.getElementById('charitiesList');
    list.innerHTML = '';

    charities.forEach(c => {
        const li = document.createElement('li');
        li.innerHTML = `<strong>${c.name}</strong>: ${c.description} <a href="${c.website}" target="_blank">Visit</a>`;
        list.appendChild(li);
    });
}

// =======================
// Event Listeners
// =======================
document.getElementById('bmiBtn').onclick = calculateBMI;
document.getElementById('registerBtn').onclick = registerUser;
document.getElementById('loadUsersBtn').onclick = getUsers;
document.getElementById('loadMealPlansBtn').onclick = loadMealPlans;
document.getElementById('loadCharitiesBtn').onclick = loadCharities;

// =======================
// Auto-load users
// =======================
getUsers();
loadMealPlans();
loadCharities();
    