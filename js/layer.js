function clearForm() {
  document.getElementById('fromNode').value = '';
  document.getElementById('toNode').value = '';
}
function calculatePath() {
  const from = document.getElementById('fromNode').value;
  const to = document.getElementById('toNode').value;
  if (!from || !to) {
    alert('Please select both nodes.');
    return;
  }
  // Placeholder for Dijkstra's calculation logic
  alert(`Calculating shortest path from ${from} to ${to}...`);
}