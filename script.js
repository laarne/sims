// script.js — connects frontend to backend API

const API = '/api/students';
let students = [];
let editIndex = -1;

const $ = id => document.getElementById(id);
const form = $('studentForm');
const tbody = $('studentsTbody');
const total = $('total');
const saveBtn = $('saveBtn');

// Fetch all students
async function fetchStudents() {
  const res = await fetch(API);
  students = await res.json();
  render();
}

// Add new student
async function addStudent(data) {
  await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  await fetchStudents();
}

// Delete student by ID
async function deleteStudent(id) {
  await fetch(`${API}/${id}`, { method: 'DELETE' });
  await fetchStudents();
}

// Display table
function render() {
  tbody.innerHTML = '';
  students.forEach(s => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${s.studentId}</td>
      <td>${s.fullName}</td>
      <td>${s.gender}</td>
      <td>${s.gmail}</td>
      <td>${s.program}</td>
      <td>${s.yearLevel}</td>
      <td>${s.university}</td>
      <td>
        <button onclick="deleteStudent('${s.studentId}')">Delete</button>
      </td>`;
    tbody.appendChild(tr);
  });
  total.textContent = students.length;
}

// Handle form submit
form.addEventListener('submit', async e => {
  e.preventDefault();
  const data = {
    studentId: form.studentId.value.trim(),
    fullName: form.fullName.value.trim(),
    gender: form.gender.value,
    gmail: form.gmail.value.trim(),
    program: form.program.value.trim(),
    yearLevel: form.yearLevel.value.trim(),
    university: form.university.value.trim()
  };

  if (!data.studentId || !data.fullName) return alert('Please fill all fields');
  if (!/^[A-Z0-9._%+-]+@gmail\.com$/i.test(data.gmail))
    return alert('Enter a valid Gmail address');

  await addStudent(data);
  form.reset();
});

fetchStudents();
