const tableBody = document.querySelector('#attendanceTable tbody');
let chart;

async function fetchData() {
  const res = await fetch('http://localhost:3000/reports');
  const data = await res.json();
  updateTable(data.attendance);
  updateChart(data.attendance);
}

function updateTable(attendance) {
  tableBody.innerHTML = '';
  attendance.forEach(a => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${a.id}</td><td>${a.type}</td><td>${a.timestamp}</td>`;
    tableBody.appendChild(tr);
  });
}

function updateChart(attendance) {
  const counts = {};
  attendance.forEach(a => counts[a.type] = (counts[a.type] || 0) + 1);
  if(chart) chart.destroy();
  const ctx = document.getElementById('attendanceChart').getContext('2d');
  chart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: Object.keys(counts),
      datasets: [{ label: 'Count', data: Object.values(counts), backgroundColor: ['#3498db','#e74c3c'] }]
    }
  });
}

// WebSocket Live Updates
const ws = new WebSocket('ws://localhost:3001');
ws.onmessage = msg => {
  const data = JSON.parse(msg.data);
  if(data.type === 'attendance') fetchData();
};

fetchData();