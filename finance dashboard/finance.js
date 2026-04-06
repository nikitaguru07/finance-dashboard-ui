// Theme toggle
const toggleBtn = document.getElementById("toggleTheme");
toggleBtn.onclick = () => {
 document.body.classList.toggle("dark");
};

// Role UI simulation
const roleSelect = document.getElementById("role");
roleSelect.addEventListener("change",()=>{
 if(roleSelect.value === "admin"){
   alert("Admin mode: You can manage data (simulated)");
 } else {
   alert("Viewer mode: Read-only access");
 }
});

let data = [
 {category:"Food",amount:300,type:"expense"},
 {category:"Salary",amount:2000,type:"income"},
 {category:"Shopping",amount:500,type:"expense"}
];

const income = data.filter(d=>d.type==='income').reduce((a,b)=>a+b.amount,0);
const expense = data.filter(d=>d.type==='expense').reduce((a,b)=>a+b.amount,0);

document.getElementById("income").textContent = income;
document.getElementById("expense").textContent = expense;

// Donut Chart
new Chart(document.getElementById("donut"),{
 type:'doughnut',
 data:{
  labels:['Savings','Spent'],
  datasets:[{
    data:[income-expense,expense]
  }]
 }
});

// Bar Chart
new Chart(document.getElementById("barChart"),{
 type:'bar',
 data:{
  labels:['Mon','Tue','Wed','Thu','Fri'],
  datasets:[{
    data:[200,300,250,400,350]
  }]
 }
});

// Activities
const act = document.getElementById("activity");
data.forEach(d=>{
 let div=document.createElement("div");
 div.className='list-item';
 div.innerHTML = `${d.category} <span>₹${d.amount}</span>`;
 act.appendChild(div);
});