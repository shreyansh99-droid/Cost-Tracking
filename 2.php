<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Cost Tracker</title>
  <link rel="stylesheet" href="2.css">
  <script src="2.js" defer></script>
</head>
<body>
  <div class="app">
    <aside class="sidebar">
      <div>
        <div class="logo2"><img src="logo.png" alt="Logo" class="logo">
            <div class="logo1">COST <br>TRACKING</div></div>
        <nav id="nav">
          <a class="active" data-section="dashboard">Dashboard</a>
          <a data-section="expenses">Expenses</a>
          <a data-section="income">Income</a>
          <a data-section="employees">Employees</a>
          <a data-section="salary">Salary Records</a>
          <a data-section="reports">Reports</a>
          <a data-section="settings">Settings</a>
        </nav>
      </div>
      
  
  
    </aside>

    <main class="main-content">
      <!-- Dashboard -->
      <section id="dashboard" class="section active">
        <header>
          <div>
            <h1>Welcome back!</h1>
            <p>Track and manage your business costs effectively</p>
          </div>
          <button class="add-record">+ Add Record</button>
        </header>
        <section class="stats">
          <div class="card green">
            <h3>Total Balance</h3>
            <p id="totalBalance">₹0</p>
          </div>
          <div class="card red">
            <h3>Monthly Expenses</h3>
            <p id="monthlyExpenses">₹0</p>
          </div>
          <div class="card blue">
            <h3>Monthly Income</h3>
            <p id="monthlyIncome">₹0</p>
          </div>
          <!--
          <div class="card purple">
            <h3>Salary Paid</h3>
            <p>₹0</p>
          </div>
        -->
        </section>
      </section>

      <!-- Expenses -->
      <section id="expenses" class="section">
        <h2>Recent Expense Records</h2>
        <table>
          <thead>
            <tr><th>Date</th><th>Category</th><th>Description</th><th>Amount</th><th>Actions</th></tr>
          </thead>
          <tbody id="expenseTableBody"></tbody>
        </table>
        <h3 style="margin-top: 30px;">Add New Expense Record</h3>
        <div class="form-group">
          <input type="date" id="expDate" />
          <select id="expCategory">
            <option>Select category</option>
            <option>Inventory</option>
            <option>Utilities</option>
            <option>Salary</option>
            <option>Maintenance</option>
          </select>
          <input type="number" placeholder="₹ 0.00" id="expAmount" />
          <input type="text" placeholder="Description" id="expDesc" />
          <button onclick="addExpense()">+ Add Record</button>
        </div>
      </section>

      <!-- Income -->
      <section id="income" class="section">
        <h2>Income Records</h2>
        <table>
          <thead>
            <tr><th>Date</th><th>Source</th><th>Description</th><th>Amount</th><th>Actions</th></tr>
          </thead>
          <tbody id="incomeTableBody"></tbody>
        </table>
        <h3 style="margin-top: 30px;">Add New Income Record</h3>
        <div class="form-group">
          <input type="date" id="incDate" />
          <input type="text" placeholder="Source" id="incCategory" />
          <input type="number" placeholder="₹ 0.00" id="incAmount" />
          <input type="text" placeholder="Description" id="incDesc" />
          <button onclick="addIncome()">+ Add Record</button>
        </div>
      </section>

      <!-- Others (placeholders) -->
      <section id="employees" class="section">
        <h2>Employees</h2>
        <button onclick="showEmployeeForm()">+ Add New Employee</button>
      
        <!-- Employee List Table -->
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Role</th>
              <th>Salary</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody id="employeeTableBody">
            <!-- Employee rows will be added here dynamically -->
          </tbody>
        </table>
        
        <!-- Add New Employee Form (Hidden by default) -->
        <div id="employeeForm" style="display:none;">
          <h3>Add Employee</h3>
          <input type="text" id="empName" placeholder="Employee Name" />
          <input type="text" id="empRole" placeholder="Role" />
          <input type="number" id="empSalary" placeholder="Salary" />
          <input type="text" id="empContact" placeholder="Contact" />
          <button onclick="addEmployee()">Save</button>
        </div>
      </section>
      <section id="salary" class="section">
        <h2>Salary Records</h2>
      
        <!-- Button to Add Salary Record -->
        <button onclick="showSalaryForm()">+ Add Salary Record</button>
      
        <!-- Salary Records Table -->
        <table>
          <thead>
            <tr>
              <th>Employee Name</th>
              <th>Salary</th>
              <th>Bonus</th>
              <th>Deductions</th>
              <th>Payment Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody id="salaryTableBody">
            <!-- Salary records will be populated here dynamically -->
          </tbody>
        </table>
      
        <!-- Add New Salary Form (Hidden by default) -->
        <div id="salaryForm" style="display:none;">
          <h3>Add Salary Record</h3>
          <input type="text" id="salaryEmpName" placeholder="Employee Name" />
          <input type="number" id="salaryAmount" placeholder="Salary" />
          <input type="number" id="salaryBonus" placeholder="Bonus" />
          <input type="number" id="salaryDeductions" placeholder="Deductions" />
          <input type="date" id="salaryDate" placeholder="Payment Date" />
          <select id="salaryStatus">
            <option value="Paid">Paid</option>
            <option value="Unpaid">Unpaid</option>
          </select>
          <button onclick="addSalaryRecord()">Save</button>
        </div>
      
        <!-- Salary Summary -->
        <div class="salary-summary">
          <h3>Total Salary Paid</h3>
          <p id="totalSalary">₹0.00</p>
        </div>
      </section>


<!-- Reports Section -->
<section id="reports" class="section">
    <h2>Reports Section</h2>
    
    <!-- Dropdown for selecting report type -->
    <div class="setting-option">
      <label for="reportSelect">Select Report:</label>
      <select id="reportSelect" onchange="updateChart()">
        <option value="expenses">Expenses</option>
        <option value="income">Income</option>
        <option value="salary">Salary</option>
      </select>
    </div>
  
    <!-- Chart.js canvas -->
    <canvas id="myChart" width="400" height="200"></canvas>
  </section>
  

      <section id="settings" class="section">
        <h2>Settings</h2>
      
        <!-- Theme Settings -->
        <div class="settings-card">
          <h3>Theme Settings</h3>
          <div class="setting-option">
            <label for="themeSelect">Choose Theme:</label>
            <select id="themeSelect" onchange="changeTheme()">
              <option value="light">Light Mode</option>
            </select>
          </div>
        </div>
      
        <!-- Currency Settings -->
        <div class="settings-card">
          <h3>Currency Settings</h3>
          <div class="setting-option">
            <label for="currencySelect">Choose Currency:</label>
            <select id="currencySelect" onchange="changeCurrency()">
              <option value="INR">₹ INR</option>
            </select>
          </div>
        </div>
      
        <!-- Language Settings -->
        <div class="settings-card">
          <h3>Language Settings</h3>
          <div class="setting-option">
            <label for="languageSelect">Choose Language:</label>
            <select id="languageSelect" onchange="changeLanguage()">
              <option value="en">English</option>
              <option value="hi">Hindi</option>
            </select>
          </div>
        </div>
      
         <!-- Logout Section -->
<div class="settings-card">
  <h3>Logout</h3>
  <form action="logout.php" method="POST" onsubmit="return confirm('Are you sure you want to log out?');">
    <button type="submit" class="action-btn">Log Out</button>
  </form>
</div>
      </section>
            
          </main>
  </div>

 
</body>
</html>
