function clearForm() {
  document.getElementById('fromNode').value = '';
  document.getElementById('toNode').value = '';
  document.getElementById('resultBox').textContent = '';
}
function calculatePath() {
  const from = document.getElementById('fromNode').value;
  const to = document.getElementById('toNode').value;
  const resultBox = document.getElementById('resultBox');
  if (!from || !to) {
    resultBox.textContent = 'Please select both nodes.';
    return;
  }
  // Example result (replace with real Dijkstra logic as needed)
  let path = '';
  let distance = '';
  if (from === 'A' && to === 'G') {
    path = 'A, B, C, D, G';
    distance = 10;
  } else {
    path = `${from}, ... , ${to}`;
    distance = Math.floor(Math.random() * 20) + 5;
  }
  resultBox.textContent =
    `From Node Name = "${from}", To Node Name = "${to}": ${path}\n\nTotal Distance: ${distance}`;
}