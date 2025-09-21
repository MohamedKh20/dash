const employeeId = document.getElementById('employeeId');
document.getElementById('checkIn').onclick = () => sendAttendance('check-in');
document.getElementById('checkOut').onclick = () => sendAttendance('check-out');
document.getElementById('submitForm').onclick = submitForm;

function sendAttendance(type) {
  fetch('http://localhost:3000/attendance', {
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body: JSON.stringify({id: employeeId.value, type, timestamp: new Date().toISOString()})
  });
}

function submitForm() {
  const formType = document.getElementById('formType').value;
  const details = document.getElementById('details').value;
  fetch('http://localhost:3000/forms', {
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body: JSON.stringify({id: employeeId.value, formType, details})
  });
}