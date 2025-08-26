let expenses = JSON.parse(localStorage.getItem('expenses')) || [];
    let income = JSON.parse(localStorage.getItem('income')) || [];

    const navLinks = document.querySelectorAll('.sidebar nav a');
    const sections = document.querySelectorAll('.section');

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        const sectionId = link.getAttribute('data-section');
        sections.forEach(sec => {
          sec.classList.remove('active');
          if (sec.id === sectionId) sec.classList.add('active');
        });
      });
    });

    document.querySelector('.add-record').addEventListener('click', () => {
      document.querySelector('[data-section="expenses"]').click();
    });

    function updateDashboard() {
      const totalIncome = income.reduce((sum, i) => sum + i.amount, 0);
      const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
      document.getElementById('monthlyIncome').textContent = `₹${totalIncome}`;
      document.getElementById('monthlyExpenses').textContent = `₹${totalExpenses}`;
      document.getElementById('totalBalance').textContent = `₹${totalIncome - totalExpenses}`;
    }

    function renderTable(data, tbodyId, isExpense = true) {
      const tbody = document.getElementById(tbodyId);
      tbody.innerHTML = '';
      data.forEach((entry, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
          <td>${entry.date}</td>
          <td>${entry.category}</td>
          <td>${entry.description}</td>
          <td style="color:${isExpense ? 'red' : 'green'};">₹${entry.amount}</td>
          <td><span class="delete" onclick="${isExpense ? `deleteExpense(${index})` : `deleteIncome(${index})`}">🗑️</span></td>
        `;
        tbody.appendChild(row);
      });
      updateDashboard();
    }

    function addExpense() {
      const date = document.getElementById('expDate').value;
      const category = document.getElementById('expCategory').value;
      const amount = parseFloat(document.getElementById('expAmount').value);
      const desc = document.getElementById('expDesc').value;
      if (!date || !category || !amount || !desc) return alert("Fill all fields!");
      expenses.push({ date, category, amount, description: desc });
      localStorage.setItem('expenses', JSON.stringify(expenses));
      renderTable(expenses, 'expenseTableBody', true);
    }

    function addIncome() {
      const date = document.getElementById('incDate').value;
      const category = document.getElementById('incCategory').value;
      const amount = parseFloat(document.getElementById('incAmount').value);
      const desc = document.getElementById('incDesc').value;
      if (!date || !category || !amount || !desc) return alert("Fill all fields!");
      income.push({ date, category, amount, description: desc });
      localStorage.setItem('income', JSON.stringify(income));
      renderTable(income, 'incomeTableBody', false);
    }

    function deleteExpense(index) {
      expenses.splice(index, 1);
      localStorage.setItem('expenses', JSON.stringify(expenses));
      renderTable(expenses, 'expenseTableBody', true);
    }

    function deleteIncome(index) {
      income.splice(index, 1);
      localStorage.setItem('income', JSON.stringify(income));
      renderTable(income, 'incomeTableBody', false);
    }

    // Initial render
    renderTable(expenses, 'expenseTableBody', true);
    renderTable(income, 'incomeTableBody', false);
    let employees = JSON.parse(localStorage.getItem('employees')) || [];

function renderEmployeeTable() {
  const tbody = document.getElementById('employeeTableBody');
  tbody.innerHTML = '';
  employees.forEach((emp, index) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${emp.name}</td>
      <td>${emp.role}</td>
      <td>₹${emp.salary}</td>
      <td><button onclick="editEmployee(${index})">Edit</button> 
          <button onclick="deleteEmployee(${index})">Delete</button>
      </td>
    `;
    tbody.appendChild(row);
  });
}

function showEmployeeForm() {
  document.getElementById('employeeForm').style.display = 'block';
}

function addEmployee() {
  const name = document.getElementById('empName').value;
  const role = document.getElementById('empRole').value;
  const salary = parseFloat(document.getElementById('empSalary').value);
  const contact = document.getElementById('empContact').value;

  if (!name || !role || !salary || !contact) {
    alert("Please fill all fields.");
    return;
  }

  employees.push({ name, role, salary, contact });
  localStorage.setItem('employees', JSON.stringify(employees));
  renderEmployeeTable();
  document.getElementById('employeeForm').reset();
  document.getElementById('employeeForm').style.display = 'none';
}

function editEmployee(index) {
  const emp = employees[index];
  document.getElementById('empName').value = emp.name;
  document.getElementById('empRole').value = emp.role;
  document.getElementById('empSalary').value = emp.salary;
  document.getElementById('empContact').value = emp.contact;

  // Show form and change 'Save' button to 'Update'
  document.getElementById('employeeForm').style.display = 'block';
  document.querySelector('button[onclick="addEmployee()"]').textContent = 'Update Employee';
  
  // Change functionality to update employee when the form is submitted again
  document.querySelector('button[onclick="addEmployee()"]').onclick = function() {
    updateEmployee(index);
  };
}

function updateEmployee(index) {
  const name = document.getElementById('empName').value;
  const role = document.getElementById('empRole').value;
  const salary = parseFloat(document.getElementById('empSalary').value);
  const contact = document.getElementById('empContact').value;

  if (!name || !role || !salary || !contact) {
    alert("Please fill all fields.");
    return;
  }

  employees[index] = { name, role, salary, contact };
  localStorage.setItem('employees', JSON.stringify(employees));
  renderEmployeeTable();
  document.getElementById('employeeForm').reset();
  document.getElementById('employeeForm').style.display = 'none';
  document.querySelector('button[onclick="addEmployee()"]').textContent = 'Save';
  document.querySelector('button[onclick="addEmployee()"]').onclick = addEmployee;
}

function deleteEmployee(index) {
  if (confirm("Are you sure you want to delete this employee?")) {
    employees.splice(index, 1);
    localStorage.setItem('employees', JSON.stringify(employees));
    renderEmployeeTable();
  }
}

// Initial render of employee data
renderEmployeeTable();

let salaryRecords = JSON.parse(localStorage.getItem('salaryRecords')) || [];

function renderSalaryTable() {
  const tbody = document.getElementById('salaryTableBody');
  tbody.innerHTML = '';
  let totalSalary = 0;

  salaryRecords.forEach((record, index) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${record.employeeName}</td>
      <td>₹${record.salary}</td>
      <td>₹${record.bonus}</td>
      <td>₹${record.deductions}</td>
      <td>${record.paymentDate}</td>
      <td>${record.status}</td>
      <td><button onclick="editSalaryRecord(${index})">Edit</button> 
          <button onclick="deleteSalaryRecord(${index})">Delete</button></td>
    `;
    tbody.appendChild(row);

    // Calculate total salary paid
    totalSalary += record.salary + record.bonus - record.deductions;
  });

  // Update total salary paid
  document.getElementById('totalSalary').textContent = `₹${totalSalary.toFixed(2)}`;
}

function showSalaryForm() {
  document.getElementById('salaryForm').style.display = 'block';
}

function addSalaryRecord() {
  const employeeName = document.getElementById('salaryEmpName').value;
  const salary = parseFloat(document.getElementById('salaryAmount').value);
  const bonus = parseFloat(document.getElementById('salaryBonus').value);
  const deductions = parseFloat(document.getElementById('salaryDeductions').value);
  const paymentDate = document.getElementById('salaryDate').value;
  const status = document.getElementById('salaryStatus').value;

  if (!employeeName || !salary || !paymentDate) {
    alert("Please fill in all required fields.");
    return;
  }

  salaryRecords.push({
    employeeName,
    salary,
    bonus,
    deductions,
    paymentDate,
    status,
  });

  localStorage.setItem('salaryRecords', JSON.stringify(salaryRecords));
  renderSalaryTable();
  document.getElementById('salaryForm').reset();
  document.getElementById('salaryForm').style.display = 'none';
}

function editSalaryRecord(index) {
  const record = salaryRecords[index];
  document.getElementById('salaryEmpName').value = record.employeeName;
  document.getElementById('salaryAmount').value = record.salary;
  document.getElementById('salaryBonus').value = record.bonus;
  document.getElementById('salaryDeductions').value = record.deductions;
  document.getElementById('salaryDate').value = record.paymentDate;
  document.getElementById('salaryStatus').value = record.status;

  document.getElementById('salaryForm').style.display = 'block';

  // Change 'Save' to 'Update'
  document.querySelector('button[onclick="addSalaryRecord()"]').textContent = 'Update Record';
  
  // Change functionality to update record
  document.querySelector('button[onclick="addSalaryRecord()"]').onclick = function () {
    updateSalaryRecord(index);
  };
}

function updateSalaryRecord(index) {
  const employeeName = document.getElementById('salaryEmpName').value;
  const salary = parseFloat(document.getElementById('salaryAmount').value);
  const bonus = parseFloat(document.getElementById('salaryBonus').value);
  const deductions = parseFloat(document.getElementById('salaryDeductions').value);
  const paymentDate = document.getElementById('salaryDate').value;
  const status = document.getElementById('salaryStatus').value;

  if (!employeeName || !salary || !paymentDate) {
    alert("Please fill in all required fields.");
    return;
  }

  salaryRecords[index] = {
    employeeName,
    salary,
    bonus,
    deductions,
    paymentDate,
    status,
  };

  localStorage.setItem('salaryRecords', JSON.stringify(salaryRecords));
  renderSalaryTable();
  document.getElementById('salaryForm').reset();
  document.getElementById('salaryForm').style.display = 'none';
  document.querySelector('button[onclick="addSalaryRecord()"]').textContent = 'Save';
  document.querySelector('button[onclick="addSalaryRecord()"]').onclick = addSalaryRecord;
}

function deleteSalaryRecord(index) {
  if (confirm("Are you sure you want to delete this salary record?")) {
    salaryRecords.splice(index, 1);
    localStorage.setItem('salaryRecords', JSON.stringify(salaryRecords));
    renderSalaryTable();
  }
}

// Initialize the salary records table
renderSalaryTable();

// Initialize Chart.js for displaying reports

// Data for different report types (Expenses, Income, Salary)
const data = {
  expenses: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      label: 'Monthly Expenses',
      data: [5000, 7000, 8000, 6000, 9000, 12000],
      backgroundColor: 'rgba(220, 53, 69, 0.6)',
      borderColor: 'rgba(220, 53, 69, 1)',
      borderWidth: 1
    }]
  },
  income: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      label: 'Monthly Income',
      data: [15000, 16000, 17000, 14000, 15000, 18000],
      backgroundColor: 'rgba(40, 167, 69, 0.6)',
      borderColor: 'rgba(40, 167, 69, 1)',
      borderWidth: 1
    }]
  },
  salary: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      label: 'Monthly Salary Paid',
      data: [5000, 6000, 5500, 5000, 5800, 6000],
      backgroundColor: 'rgba(0, 123, 255, 0.6)',
      borderColor: 'rgba(0, 123, 255, 1)',
      borderWidth: 1
    }]
  }
};

// Initialize Chart.js
let myChart = new Chart(document.getElementById('myChart'), {
  type: 'bar',  // You can change this to line, pie, etc.
  data: data.expenses,  // Default chart data (Expenses)
  options: {
    responsive: true,
    scales: {
      y: {
        beginAtZero: true
      }
    }
  }
});

// Function to update chart based on the selected report type
function updateChart() {
  const reportType = document.getElementById('reportSelect').value;

  // Update chart data dynamically based on the selected report
  myChart.data = data[reportType];  // Change data to Expenses, Income, or Salary
  myChart.update();  // Update chart with new data
}



// Handle theme change
function changeTheme() {
  const theme = document.getElementById('themeSelect').value;
  const body = document.body;
  if (theme === 'dark') {
    body.style.backgroundColor = '#2c3e50'; // Dark background
    body.style.color = '#ecf0f1'; // Light text

    // Optional: Update sidebar and main content for dark mode
    document.querySelector('.sidebar').style.backgroundColor = '#34495e';
    document.querySelector('.main-content').style.backgroundColor = '#2c3e50';
  } else {
    body.style.backgroundColor = '#f3f4f6'; // Light background
    body.style.color = '#333'; // Dark text

    // Reset sidebar and main content for light mode
    document.querySelector('.sidebar').style.backgroundColor = '#5b4baf';
    document.querySelector('.main-content').style.backgroundColor = '#fff';
  }
}


// Handle currency change
// Handle currency change
function changeCurrency() {
  const currency = document.getElementById('currencySelect').value;
  let currencySymbol;

  if (currency === 'USD') {
    currencySymbol = '$';
  } else if (currency === 'EUR') {
    currencySymbol = '€';
  } else {
    currencySymbol = '₹';
  }

  // Update the displayed currency symbol on the page
  document.querySelectorAll('.currency').forEach(element => {
    element.textContent = currencySymbol;  // Replace currency symbol in expenses, income, etc.
  });
}


// Handle language change
// Handle language change
function changeLanguage() {
  const language = document.getElementById('languageSelect').value;

  // Example: Change headings/text based on selected language
  if (language === 'hi') {
    document.querySelector('h2').textContent = 'सेटिंग्स';  // Settings in Hindi
    document.querySelectorAll('h3').forEach(h3 => {
      h3.textContent = h3.textContent === 'Theme Settings' ? 'थीम सेटिंग्स' : h3.textContent;
      h3.textContent = h3.textContent === 'Currency Settings' ? 'मुद्रा सेटिंग्स' : h3.textContent;
      h3.textContent = h3.textContent === 'Language Settings' ? 'भाषा सेटिंग्स' : h3.textContent;
    });
    document.querySelector('button').textContent = 'उपयोगकर्ता नाम / ईमेल बदलें';  // Change Username / Email in Hindi
  } else {
    document.querySelector('h2').textContent = 'Settings';
    document.querySelectorAll('h3').forEach(h3 => {
      h3.textContent = h3.textContent === 'थीम सेटिंग्स' ? 'Theme Settings' : h3.textContent;
      h3.textContent = h3.textContent === 'मुद्रा सेटिंग्स' ? 'Currency Settings' : h3.textContent;
      h3.textContent = h3.textContent === 'भाषा सेटिंग्स' ? 'Language Settings' : h3.textContent;
    });
    document.querySelector('button').textContent = 'Change Username / Email';
  }
}


// Placeholder function for changing account info

// Open the modal when the 'Change Profile' button is clicked
function openProfileModal() {
  document.getElementById('profileModal').style.display = 'block';
}

// Close the modal when the close button is clicked
function closeProfileModal() {
  document.getElementById('profileModal').style.display = 'none';
}


// Function to save profile (you can add additional validation if needed)
function saveProfile() {
  // Get values from the form inputs
  const mobile = document.getElementById('mobile').value;
  const name = document.getElementById('name').value;
  const address = document.getElementById('address').value;
  const password = document.getElementById('password').value;

  // Here, you can send this data to your server to update the profile
  // For now, just log it to the console
  console.log('Profile Updated:', { mobile, name, address, password });

  // After saving, close the modal and update the profile in the footer
  document.querySelector('.profile-name').textContent = name;
  document.querySelector('.profile-title').textContent = 'Updated Profile'; // You can update the title as needed
  
  // Close the modal
  closeProfileModal();
}