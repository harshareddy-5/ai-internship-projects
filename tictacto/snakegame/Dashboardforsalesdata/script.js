const labels = ["Jan","Feb","Mar","Apr","May"];

const data = {
  labels: labels,
  datasets: [{
    label: 'Sales',
    data: [12,19,3,5,2],
    borderWidth: 1
  }]
};

new Chart(document.getElementById("barChart"),{
  type:'bar',
  data:data
});

new Chart(document.getElementById("lineChart"),{
  type:'line',
  data:data
});

new Chart(document.getElementById("pieChart"),{
  type:'pie',
  data:data
});

new Chart(document.getElementById("doughnutChart"),{
  type:'doughnut',
  data:data
});

new Chart(document.getElementById("radarChart"),{
  type:'radar',
  data:data
});