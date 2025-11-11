     // Data Management
        class DataManager {
            constructor() {
                this.initializeData();
            }
            
            initializeData() {
                // Initialize users if not exists
                if (!localStorage.getItem('users')) {
                    const defaultUsers = [
                        { username: 'admin', password: 'admin123' }
                    ];
                    localStorage.setItem('users', JSON.stringify(defaultUsers));
                }
                
                // Initialize currentUser if not exists
                if (!localStorage.getItem('currentUser')) {
                    localStorage.setItem('currentUser', '');
                }
                
                // Initialize products if not exists
                if (!localStorage.getItem('products')) {
                    const sampleProducts = [
                        { id: '1', name: 'Rice 5kg', price: 12.99, quantity: 50, code: 'RIC001' },
                        { id: '2', name: 'Sugar 2kg', price: 4.99, quantity: 30, code: 'SUG002' },
                        { id: '3', name: 'Cooking Oil 1L', price: 8.49, quantity: 20, code: 'OIL003' }
                    ];
                    localStorage.setItem('products', JSON.stringify(sampleProducts));
                }
                
                // Initialize sales if not exists
                if (!localStorage.getItem('sales')) {
                    const sampleSales = [
                        { id: '1', productId: '1', productName: 'Rice 5kg', quantity: 2, unitPrice: 12.99, total: 25.98, date: new Date().toISOString().split('T')[0] },
                        { id: '2', productId: '2', productName: 'Sugar 2kg', quantity: 1, unitPrice: 4.99, total: 4.99, date: new Date().toISOString().split('T')[0] }
                    ];
                    localStorage.setItem('sales', JSON.stringify(sampleSales));
                }
                
                // Initialize debts if not exists
                if (!localStorage.getItem('debts')) {
                    const sampleDebts = [
                        { id: '1', customerName: 'John Doe', customerPhone: '555-1234', amount: 45.50, date: new Date().toISOString().split('T')[0], status: 'unpaid' },
                        { id: '2', customerName: 'Jane Smith', customerPhone: '555-5678', amount: 23.75, date: new Date().toISOString().split('T')[0], status: 'paid' }
                    ];
                    localStorage.setItem('debts', JSON.stringify(sampleDebts));
                }
            }
            
            getUsers() {
                return JSON.parse(localStorage.getItem('users')) || [];
            }
            
            setUsers(users) {
                localStorage.setItem('users', JSON.stringify(users));
            }
            
            getCurrentUser() {
                return localStorage.getItem('currentUser');
            }
            
            setCurrentUser(username) {
                localStorage.setItem('currentUser', username);
            }
            
            getProducts() {
                return JSON.parse(localStorage.getItem('products')) || [];
            }
            
            setProducts(products) {
                localStorage.setItem('products', JSON.stringify(products));
            }
            
            getSales() {
                return JSON.parse(localStorage.getItem('sales')) || [];
            }
            
            setSales(sales) {
                localStorage.setItem('sales', JSON.stringify(sales));
            }
            
            getDebts() {
                return JSON.parse(localStorage.getItem('debts')) || [];
            }
            
            setDebts(debts) {
                localStorage.setItem('debts', JSON.stringify(debts));
            }
        }

        // PDF Export Manager
        class PDFExportManager {
            static exportProducts(products, title = 'Product List') {
                const { jsPDF } = window.jspdf;
                const doc = new jsPDF();
                
                // Add title
                doc.setFontSize(18);
                doc.text(title, 14, 15);
                
                // Add date
                doc.setFontSize(10);
                doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 22);
                
                // Prepare table data
                const tableData = products.map(product => [
                    product.name,
                    `$${product.price.toFixed(2)}`,
                    product.quantity,
                    product.code || '-'
                ]);
                
                // Add table
                doc.autoTable({
                    startY: 30,
                    head: [['Name', 'Price', 'Quantity', 'Code']],
                    body: tableData,
                    theme: 'grid',
                    headStyles: { fillColor: [52, 152, 219] }
                });
                
                // Save the PDF
                doc.save('products_report.pdf');
            }
            
            static exportSales(sales, title = 'Sales Report') {
                const { jsPDF } = window.jspdf;
                const doc = new jsPDF();
                
                // Add title
                doc.setFontSize(18);
                doc.text(title, 14, 15);
                
                // Add date
                doc.setFontSize(10);
                doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 22);
                
                // Calculate total
                const total = sales.reduce((sum, sale) => sum + sale.total, 0);
                
                // Prepare table data
                const tableData = sales.map(sale => [
                    sale.date,
                    sale.productName,
                    sale.quantity,
                    `$${sale.unitPrice.toFixed(2)}`,
                    `$${sale.total.toFixed(2)}`
                ]);
                
                // Add table
                doc.autoTable({
                    startY: 30,
                    head: [['Date', 'Product', 'Quantity', 'Unit Price', 'Total']],
                    body: tableData,
                    theme: 'grid',
                    headStyles: { fillColor: [46, 204, 113] },
                    foot: [['', '', '', 'Total:', `$${total.toFixed(2)}`]]
                });
                
                // Save the PDF
                doc.save('sales_report.pdf');
            }
            
            static exportDebts(debts, title = 'Customer Debts Report') {
                const { jsPDF } = window.jspdf;
                const doc = new jsPDF();
                
                // Add title
                doc.setFontSize(18);
                doc.text(title, 14, 15);
                
                // Add date
                doc.setFontSize(10);
                doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 22);
                
                // Calculate totals
                const totalDebts = debts.reduce((sum, debt) => sum + debt.amount, 0);
                const unpaidDebts = debts
                    .filter(debt => debt.status === 'unpaid')
                    .reduce((sum, debt) => sum + debt.amount, 0);
                
                // Prepare table data
                const tableData = debts.map(debt => [
                    debt.customerName,
                    debt.customerPhone,
                    `$${debt.amount.toFixed(2)}`,
                    debt.date,
                    debt.status === 'paid' ? 'Paid' : 'Unpaid'
                ]);
                
                // Add table
                doc.autoTable({
                    startY: 30,
                    head: [['Customer', 'Phone', 'Amount', 'Date', 'Status']],
                    body: tableData,
                    theme: 'grid',
                    headStyles: { fillColor: [241, 196, 15] },
                    foot: [
                        ['', '', `$${totalDebts.toFixed(2)}`, '', 'Total'],
                        ['', '', `$${unpaidDebts.toFixed(2)}`, '', 'Unpaid']
                    ]
                });
                
                // Save the PDF
                doc.save('debts_report.pdf');
            }
            
            static exportSalesChart(salesData, title = 'Sales Summary') {
                const { jsPDF } = window.jspdf;
                const doc = new jsPDF();
                
                // Add title
                doc.setFontSize(18);
                doc.text(title, 14, 15);
                
                // Add date
                doc.setFontSize(10);
                doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 22);
                
                // Add a simple chart representation
                let yPos = 40;
                const maxValue = Math.max(...Object.values(salesData));
                
                Object.entries(salesData).forEach(([date, value]) => {
                    const barWidth = (value / maxValue) * 150;
                    
                    // Date label
                    doc.setFontSize(10);
                    doc.text(date, 14, yPos + 5);
                    
                    // Bar
                    doc.setFillColor(52, 152, 219);
                    doc.rect(50, yPos, barWidth, 8, 'F');
                    
                    // Value
                    doc.text(`$${value.toFixed(2)}`, 50 + barWidth + 5, yPos + 5);
                    
                    yPos += 15;
                });
                
                // Save the PDF
                doc.save('sales_chart.pdf');
            }
        }

        // UI Controller
        class UIController {
            constructor() {
                this.dataManager = new DataManager();
                this.currentTab = 'dashboard';
                this.currentDebtTab = 'all';
                this.editingProductId = null;
                this.editingSaleId = null;
                this.editingDebtId = null;
                this.sidebarCollapsed = false;
                this.passwordVisible = false;
                
                this.initializeEventListeners();
                this.checkLoginStatus();
            }
            
            initializeEventListeners() {
                // Login
                document.getElementById('login-btn').addEventListener('click', () => this.handleLogin());
                
                // Enter key for login
                document.getElementById('username').addEventListener('keypress', (e) => {
                    if (e.key === 'Enter') this.handleLogin();
                });
                
                document.getElementById('password').addEventListener('keypress', (e) => {
                    if (e.key === 'Enter') this.handleLogin();
                });
                
                // Password visibility toggle
                document.getElementById('password-toggle').addEventListener('click', () => this.togglePasswordVisibility());
                
                // Logout
                document.getElementById('logout-btn').addEventListener('click', () => this.handleLogout());
                
                // Sidebar navigation
                document.querySelectorAll('.sidebar-menu a').forEach(link => {
                    link.addEventListener('click', (e) => {
                        e.preventDefault();
                        this.switchTab(e.target.closest('a').getAttribute('data-tab'));
                    });
                });
                
                // Debt tabs
                document.querySelectorAll('[data-debt-tab]').forEach(tab => {
                    tab.addEventListener('click', (e) => {
                        this.switchDebtTab(e.target.getAttribute('data-debt-tab'));
                    });
                });
                
                // Product form
                document.getElementById('product-form').addEventListener('submit', (e) => {
                    e.preventDefault();
                    this.handleProductSubmit();
                });
                
                // Sale form
                document.getElementById('sale-form').addEventListener('submit', (e) => {
                    e.preventDefault();
                    this.handleSaleSubmit();
                });
                
                // Debt form
                document.getElementById('debt-form').addEventListener('submit', (e) => {
                    e.preventDefault();
                    this.handleDebtSubmit();
                });
                
                // Settings form
                document.getElementById('settings-form').addEventListener('submit', (e) => {
                    e.preventDefault();
                    this.handleSettingsSubmit();
                });
                
                // Sale product selection
                document.getElementById('sale-product').addEventListener('change', () => {
                    this.updateSaleCalculation();
                });
                
                // Sale quantity change
                document.getElementById('sale-quantity').addEventListener('input', () => {
                    this.updateSaleCalculation();
                });
                
                // PDF Export buttons
                document.getElementById('download-products').addEventListener('click', () => {
                    this.exportProductsPDF();
                });
                
                document.getElementById('download-sales').addEventListener('click', () => {
                    this.exportSalesPDF();
                });
                
                document.getElementById('download-debts').addEventListener('click', () => {
                    this.exportDebtsPDF();
                });
                
                document.getElementById('download-sales-chart').addEventListener('click', () => {
                    this.exportSalesChartPDF();
                });
                
                // Sidebar toggle
                document.querySelector('.toggle-sidebar').addEventListener('click', () => {
                    this.toggleSidebar();
                });
                
                // Mobile menu toggle
                document.querySelector('.mobile-menu-btn').addEventListener('click', () => {
                    this.toggleMobileMenu();
                });
            }
            
            checkLoginStatus() {
                const currentUser = this.dataManager.getCurrentUser();
                if (currentUser) {
                    this.showDashboard();
                    this.updateDashboard();
                    this.loadProductsTable();
                    this.loadSalesTable();
                    this.loadDebtsTable();
                    document.getElementById('current-user').textContent = `Welcome, ${currentUser}`;
                } else {
                    this.showLogin();
                }
            }
            
            handleLogin() {
                const username = document.getElementById('username').value.trim();
                const password = document.getElementById('password').value;
                
                // Validate inputs
                let isValid = true;
                
                if (!username) {
                    document.getElementById('username').classList.add('error');
                    document.getElementById('username-error').style.display = 'block';
                    isValid = false;
                } else {
                    document.getElementById('username').classList.remove('error');
                    document.getElementById('username-error').style.display = 'none';
                }
                
                if (!password) {
                    document.getElementById('password').classList.add('error');
                    document.getElementById('password-error').style.display = 'block';
                    isValid = false;
                } else {
                    document.getElementById('password').classList.remove('error');
                    document.getElementById('password-error').style.display = 'none';
                }
                
                if (!isValid) {
                    this.showToast('Please fill in all required fields!', 'error');
                    return;
                }
                
                // Show loading state
                document.getElementById('login-text').style.display = 'none';
                document.getElementById('login-spinner').style.display = 'inline-block';
                
                // Simulate login delay
                setTimeout(() => {
                    const users = this.dataManager.getUsers();
                    const user = users.find(u => u.username === username && u.password === password);
                    
                    if (user) {
                        this.dataManager.setCurrentUser(username);
                        this.showDashboard();
                        this.updateDashboard();
                        this.loadProductsTable();
                        this.loadSalesTable();
                        this.loadDebtsTable();
                        document.getElementById('current-user').textContent = `Welcome, ${username}`;
                        this.showToast('Login successful!', 'success');
                    } else {
                        this.showToast('Invalid username or password!', 'error');
                    }
                    
                    // Reset loading state
                    document.getElementById('login-text').style.display = 'inline-block';
                    document.getElementById('login-spinner').style.display = 'none';
                }, 1000);
            }
            
            togglePasswordVisibility() {
                const passwordInput = document.getElementById('password');
                const toggleIcon = document.getElementById('password-toggle').querySelector('i');
                
                if (this.passwordVisible) {
                    passwordInput.type = 'password';
                    toggleIcon.classList.remove('fa-eye-slash');
                    toggleIcon.classList.add('fa-eye');
                } else {
                    passwordInput.type = 'text';
                    toggleIcon.classList.remove('fa-eye');
                    toggleIcon.classList.add('fa-eye-slash');
                }
                
                this.passwordVisible = !this.passwordVisible;
            }
            
            handleLogout() {
                this.dataManager.setCurrentUser('');
                this.showLogin();
                this.showToast('Logged out successfully!', 'success');
            }
            
            showLogin() {
                document.getElementById('login-page').style.display = 'flex';
                document.getElementById('dashboard-page').style.display = 'none';
                document.getElementById('username').value = '';
                document.getElementById('password').value = '';
                
                // Reset any error states
                document.getElementById('username').classList.remove('error');
                document.getElementById('password').classList.remove('error');
                document.getElementById('username-error').style.display = 'none';
                document.getElementById('password-error').style.display = 'none';
                
                // Focus on username field
                document.getElementById('username').focus();
            }
            
            showDashboard() {
                document.getElementById('login-page').style.display = 'none';
                document.getElementById('dashboard-page').style.display = 'flex';
            }
            
            switchTab(tabName) {
                // Update active tab in sidebar
                document.querySelectorAll('.sidebar-menu a').forEach(link => {
                    link.classList.remove('active');
                });
                document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
                
                // Update active content
                document.querySelectorAll('.tab-content').forEach(content => {
                    content.classList.remove('active');
                });
                document.getElementById(tabName).classList.add('active');
                
                // Update page title
                document.getElementById('page-title').textContent = this.getTabTitle(tabName);
                
                this.currentTab = tabName;
                
                // Load specific data if needed
                if (tabName === 'products') {
                    this.loadProductsTable();
                } else if (tabName === 'sales') {
                    this.loadSalesTable();
                    this.populateProductDropdown();
                } else if (tabName === 'debts') {
                    this.loadDebtsTable();
                } else if (tabName === 'dashboard') {
                    this.updateDashboard();
                }
                
                // Close mobile menu if open
                this.closeMobileMenu();
            }
            
            switchDebtTab(tabName) {
                // Update active debt tab
                document.querySelectorAll('[data-debt-tab]').forEach(tab => {
                    tab.classList.remove('active');
                });
                document.querySelector(`[data-debt-tab="${tabName}"]`).classList.add('active');
                
                this.currentDebtTab = tabName;
                this.loadDebtsTable();
            }
            
            getTabTitle(tabName) {
                const titles = {
                    'dashboard': 'Dashboard',
                    'products': 'Product Management',
                    'sales': 'Sales Management',
                    'debts': 'Customer Debt Management',
                    'settings': 'Settings'
                };
                return titles[tabName] || 'Dashboard';
            }
            
            // Product Management
            handleProductSubmit() {
                const name = document.getElementById('product-name').value;
                const price = parseFloat(document.getElementById('product-price').value);
                const quantity = parseInt(document.getElementById('product-quantity').value);
                const code = document.getElementById('product-code').value;
                
                if (this.editingProductId !== null) {
                    // Update existing product
                    const products = this.dataManager.getProducts();
                    const productIndex = products.findIndex(p => p.id === this.editingProductId);
                    
                    if (productIndex !== -1) {
                        products[productIndex] = {
                            ...products[productIndex],
                            name,
                            price,
                            quantity,
                            code
                        };
                        
                        this.dataManager.setProducts(products);
                        this.editingProductId = null;
                        document.getElementById('product-form').querySelector('button').textContent = 'Add Product';
                        this.showToast('Product updated successfully!', 'success');
                    }
                } else {
                    // Add new product
                    const products = this.dataManager.getProducts();
                    const newProduct = {
                        id: Date.now().toString(),
                        name,
                        price,
                        quantity,
                        code
                    };
                    
                    products.push(newProduct);
                    this.dataManager.setProducts(products);
                    this.showToast('Product added successfully!', 'success');
                }
                
                // Reset form
                document.getElementById('product-form').reset();
                
                // Update UI
                this.loadProductsTable();
                this.updateDashboard();
                
                if (this.currentTab === 'sales') {
                    this.populateProductDropdown();
                }
            }
            
            loadProductsTable() {
                const products = this.dataManager.getProducts();
                const tbody = document.querySelector('#products-table tbody');
                
                tbody.innerHTML = '';
                
                products.forEach(product => {
                    const row = document.createElement('tr');
                    row.innerHTML = `
                        <td>${product.name}</td>
                        <td>$${product.price.toFixed(2)}</td>
                        <td>${product.quantity}</td>
                        <td>${product.code || '-'}</td>
                        <td class="action-buttons">
                            <button class="action-btn edit-btn" data-id="${product.id}"><i class="fas fa-edit"></i></button>
                            <button class="action-btn delete-btn" data-id="${product.id}"><i class="fas fa-trash"></i></button>
                        </td>
                    `;
                    tbody.appendChild(row);
                });
                
                // Add event listeners for edit and delete buttons
                document.querySelectorAll('.edit-btn').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        const productId = e.target.closest('button').getAttribute('data-id');
                        this.editProduct(productId);
                    });
                });
                
                document.querySelectorAll('.delete-btn').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        const productId = e.target.closest('button').getAttribute('data-id');
                        this.deleteProduct(productId);
                    });
                });
            }
            
            editProduct(productId) {
                const products = this.dataManager.getProducts();
                const product = products.find(p => p.id === productId);
                
                if (product) {
                    document.getElementById('product-name').value = product.name;
                    document.getElementById('product-price').value = product.price;
                    document.getElementById('product-quantity').value = product.quantity;
                    document.getElementById('product-code').value = product.code || '';
                    
                    this.editingProductId = productId;
                    document.getElementById('product-form').querySelector('button').textContent = 'Update Product';
                    
                    // Scroll to form
                    document.getElementById('product-form').scrollIntoView({ behavior: 'smooth' });
                }
            }
            
            deleteProduct(productId) {
                if (confirm('Are you sure you want to delete this product?')) {
                    const products = this.dataManager.getProducts();
                    const updatedProducts = products.filter(p => p.id !== productId);
                    this.dataManager.setProducts(updatedProducts);
                    
                    this.loadProductsTable();
                    this.updateDashboard();
                    
                    if (this.currentTab === 'sales') {
                        this.populateProductDropdown();
                    }
                    
                    this.showToast('Product deleted successfully!', 'success');
                }
            }
            
            // Sales Management
            handleSaleSubmit() {
                const productId = document.getElementById('sale-product').value;
                const quantity = parseInt(document.getElementById('sale-quantity').value);
                const date = document.getElementById('sale-date').value;
                
                const products = this.dataManager.getProducts();
                const product = products.find(p => p.id === productId);
                
                if (!product) {
                    this.showToast('Please select a valid product!', 'error');
                    return;
                }
                
                if (quantity > product.quantity) {
                    this.showToast('Not enough stock available!', 'error');
                    return;
                }
                
                if (this.editingSaleId !== null) {
                    // Update existing sale
                    const sales = this.dataManager.getSales();
                    const saleIndex = sales.findIndex(s => s.id === this.editingSaleId);
                    
                    if (saleIndex !== -1) {
                        // Restore previous product quantity
                        const oldSale = sales[saleIndex];
                        const oldProduct = products.find(p => p.id === oldSale.productId);
                        if (oldProduct) {
                            oldProduct.quantity += oldSale.quantity;
                        }
                        
                        // Update product quantity for new sale
                        product.quantity -= quantity;
                        
                        sales[saleIndex] = {
                            ...sales[saleIndex],
                            productId,
                            productName: product.name,
                            quantity,
                            unitPrice: product.price,
                            total: product.price * quantity,
                            date
                        };
                        
                        this.dataManager.setSales(sales);
                        this.dataManager.setProducts(products);
                        this.editingSaleId = null;
                        document.getElementById('sale-form').querySelector('button').textContent = 'Record Sale';
                        this.showToast('Sale updated successfully!', 'success');
                    }
                } else {
                    // Add new sale
                    const sales = this.dataManager.getSales();
                    const newSale = {
                        id: Date.now().toString(),
                        productId,
                        productName: product.name,
                        quantity,
                        unitPrice: product.price,
                        total: product.price * quantity,
                        date
                    };
                    
                    sales.push(newSale);
                    this.dataManager.setSales(sales);
                    
                    // Update product quantity
                    product.quantity -= quantity;
                    this.dataManager.setProducts(products);
                    this.showToast('Sale recorded successfully!', 'success');
                }
                
                // Reset form
                document.getElementById('sale-form').reset();
                document.getElementById('sale-unit-price').value = '';
                document.getElementById('sale-total').value = '';
                
                // Update UI
                this.loadSalesTable();
                this.updateDashboard();
                this.populateProductDropdown();
            }
            
            loadSalesTable() {
                const sales = this.dataManager.getSales();
                const tbody = document.querySelector('#sales-table tbody');
                
                tbody.innerHTML = '';
                
                sales.forEach(sale => {
                    const row = document.createElement('tr');
                    row.innerHTML = `
                        <td>${sale.date}</td>
                        <td>${sale.productName}</td>
                        <td>${sale.quantity}</td>
                        <td>$${sale.unitPrice.toFixed(2)}</td>
                        <td>$${sale.total.toFixed(2)}</td>
                        <td class="action-buttons">
                            <button class="action-btn edit-btn" data-id="${sale.id}"><i class="fas fa-edit"></i></button>
                            <button class="action-btn delete-btn" data-id="${sale.id}"><i class="fas fa-trash"></i></button>
                        </td>
                    `;
                    tbody.appendChild(row);
                });
                
                // Add event listeners for edit and delete buttons
                document.querySelectorAll('#sales-table .edit-btn').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        const saleId = e.target.closest('button').getAttribute('data-id');
                        this.editSale(saleId);
                    });
                });
                
                document.querySelectorAll('#sales-table .delete-btn').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        const saleId = e.target.closest('button').getAttribute('data-id');
                        this.deleteSale(saleId);
                    });
                });
            }
            
            editSale(saleId) {
                const sales = this.dataManager.getSales();
                const sale = sales.find(s => s.id === saleId);
                
                if (sale) {
                    document.getElementById('sale-product').value = sale.productId;
                    document.getElementById('sale-quantity').value = sale.quantity;
                    document.getElementById('sale-date').value = sale.date;
                    
                    this.updateSaleCalculation();
                    
                    this.editingSaleId = saleId;
                    document.getElementById('sale-form').querySelector('button').textContent = 'Update Sale';
                    
                    // Scroll to form
                    document.getElementById('sale-form').scrollIntoView({ behavior: 'smooth' });
                }
            }
            
            deleteSale(saleId) {
                if (confirm('Are you sure you want to delete this sale?')) {
                    const sales = this.dataManager.getSales();
                    const sale = sales.find(s => s.id === saleId);
                    
                    if (sale) {
                        // Restore product quantity
                        const products = this.dataManager.getProducts();
                        const product = products.find(p => p.id === sale.productId);
                        
                        if (product) {
                            product.quantity += sale.quantity;
                            this.dataManager.setProducts(products);
                        }
                        
                        const updatedSales = sales.filter(s => s.id !== saleId);
                        this.dataManager.setSales(updatedSales);
                        
                        this.loadSalesTable();
                        this.updateDashboard();
                        this.populateProductDropdown();
                        
                        this.showToast('Sale deleted successfully!', 'success');
                    }
                }
            }
            
            populateProductDropdown() {
                const products = this.dataManager.getProducts();
                const dropdown = document.getElementById('sale-product');
                
                // Clear existing options except the first one
                while (dropdown.options.length > 1) {
                    dropdown.remove(1);
                }
                
                // Add product options
                products.forEach(product => {
                    if (product.quantity > 0) {
                        const option = document.createElement('option');
                        option.value = product.id;
                        option.textContent = `${product.name} (Stock: ${product.quantity})`;
                        dropdown.appendChild(option);
                    }
                });
            }
            
            updateSaleCalculation() {
                const productId = document.getElementById('sale-product').value;
                const quantity = parseInt(document.getElementById('sale-quantity').value) || 0;
                
                if (productId) {
                    const products = this.dataManager.getProducts();
                    const product = products.find(p => p.id === productId);
                    
                    if (product) {
                        document.getElementById('sale-unit-price').value = `$${product.price.toFixed(2)}`;
                        
                        if (quantity > 0) {
                            const total = product.price * quantity;
                            document.getElementById('sale-total').value = `$${total.toFixed(2)}`;
                        } else {
                            document.getElementById('sale-total').value = '';
                        }
                    }
                } else {
                    document.getElementById('sale-unit-price').value = '';
                    document.getElementById('sale-total').value = '';
                }
            }
            
            // Debt Management
            handleDebtSubmit() {
                const customerName = document.getElementById('customer-name').value;
                const customerPhone = document.getElementById('customer-phone').value;
                const amount = parseFloat(document.getElementById('debt-amount').value);
                const date = document.getElementById('debt-date').value;
                
                if (this.editingDebtId !== null) {
                    // Update existing debt
                    const debts = this.dataManager.getDebts();
                    const debtIndex = debts.findIndex(d => d.id === this.editingDebtId);
                    
                    if (debtIndex !== -1) {
                        debts[debtIndex] = {
                            ...debts[debtIndex],
                            customerName,
                            customerPhone,
                            amount,
                            date
                        };
                        
                        this.dataManager.setDebts(debts);
                        this.editingDebtId = null;
                        document.getElementById('debt-form').querySelector('button').textContent = 'Add Debt';
                        this.showToast('Debt updated successfully!', 'success');
                    }
                } else {
                    // Add new debt
                    const debts = this.dataManager.getDebts();
                    const newDebt = {
                        id: Date.now().toString(),
                        customerName,
                        customerPhone,
                        amount,
                        date,
                        status: 'unpaid'
                    };
                    
                    debts.push(newDebt);
                    this.dataManager.setDebts(debts);
                    this.showToast('Debt added successfully!', 'success');
                }
                
                // Reset form
                document.getElementById('debt-form').reset();
                
                // Update UI
                this.loadDebtsTable();
                this.updateDashboard();
            }
            
            loadDebtsTable() {
                const debts = this.dataManager.getDebts();
                const tbody = document.querySelector('#debts-table tbody');
                
                tbody.innerHTML = '';
                
                let filteredDebts = debts;
                
                if (this.currentDebtTab === 'paid') {
                    filteredDebts = debts.filter(d => d.status === 'paid');
                } else if (this.currentDebtTab === 'unpaid') {
                    filteredDebts = debts.filter(d => d.status === 'unpaid');
                }
                
                filteredDebts.forEach(debt => {
                    const row = document.createElement('tr');
                    row.innerHTML = `
                        <td>${debt.customerName}</td>
                        <td>${debt.customerPhone}</td>
                        <td>$${debt.amount.toFixed(2)}</td>
                        <td>${debt.date}</td>
                        <td>
                            <span class="status-badge status-${debt.status}">
                                ${debt.status === 'paid' ? 'Paid' : 'Unpaid'}
                            </span>
                        </td>
                        <td class="action-buttons">
                            ${debt.status === 'unpaid' ? 
                                `<button class="action-btn edit-btn" data-id="${debt.id}"><i class="fas fa-edit"></i></button>
                                 <button class="action-btn mark-paid-btn" data-id="${debt.id}"><i class="fas fa-check"></i></button>` : 
                                ''}
                            <button class="action-btn delete-btn" data-id="${debt.id}"><i class="fas fa-trash"></i></button>
                        </td>
                    `;
                    tbody.appendChild(row);
                });
                
                // Add event listeners for action buttons
                document.querySelectorAll('#debts-table .edit-btn').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        const debtId = e.target.closest('button').getAttribute('data-id');
                        this.editDebt(debtId);
                    });
                });
                
                document.querySelectorAll('#debts-table .mark-paid-btn').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        const debtId = e.target.closest('button').getAttribute('data-id');
                        this.markDebtAsPaid(debtId);
                    });
                });
                
                document.querySelectorAll('#debts-table .delete-btn').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        const debtId = e.target.closest('button').getAttribute('data-id');
                        this.deleteDebt(debtId);
                    });
                });
            }
            
            editDebt(debtId) {
                const debts = this.dataManager.getDebts();
                const debt = debts.find(d => d.id === debtId);
                
                if (debt) {
                    document.getElementById('customer-name').value = debt.customerName;
                    document.getElementById('customer-phone').value = debt.customerPhone;
                    document.getElementById('debt-amount').value = debt.amount;
                    document.getElementById('debt-date').value = debt.date;
                    
                    this.editingDebtId = debtId;
                    document.getElementById('debt-form').querySelector('button').textContent = 'Update Debt';
                    
                    // Scroll to form
                    document.getElementById('debt-form').scrollIntoView({ behavior: 'smooth' });
                }
            }
            
            markDebtAsPaid(debtId) {
                const debts = this.dataManager.getDebts();
                const debtIndex = debts.findIndex(d => d.id === debtId);
                
                if (debtIndex !== -1) {
                    debts[debtIndex].status = 'paid';
                    this.dataManager.setDebts(debts);
                    
                    this.loadDebtsTable();
                    this.updateDashboard();
                    
                    this.showToast('Debt marked as paid!', 'success');
                }
            }
            
            deleteDebt(debtId) {
                if (confirm('Are you sure you want to delete this debt record?')) {
                    const debts = this.dataManager.getDebts();
                    const updatedDebts = debts.filter(d => d.id !== debtId);
                    this.dataManager.setDebts(updatedDebts);
                    
                    this.loadDebtsTable();
                    this.updateDashboard();
                    
                    this.showToast('Debt deleted successfully!', 'success');
                }
            }
            
            // Settings Management
            handleSettingsSubmit() {
                const newUsername = document.getElementById('new-username').value;
                const newPassword = document.getElementById('new-password').value;
                
                const users = this.dataManager.getUsers();
                const currentUser = this.dataManager.getCurrentUser();
                
                // Find and update the current user
                const userIndex = users.findIndex(u => u.username === currentUser);
                
                if (userIndex !== -1) {
                    users[userIndex] = {
                        username: newUsername,
                        password: newPassword
                    };
                    
                    this.dataManager.setUsers(users);
                    this.dataManager.setCurrentUser(newUsername);
                    
                    document.getElementById('current-user').textContent = `Welcome, ${newUsername}`;
                    
                    this.showToast('Credentials updated successfully!', 'success');
                    
                    // Reset form
                    document.getElementById('settings-form').reset();
                }
            }
            
            // Dashboard Updates
            updateDashboard() {
                const products = this.dataManager.getProducts();
                const sales = this.dataManager.getSales();
                const debts = this.dataManager.getDebts();
                
                // Update product count
                document.getElementById('total-products').textContent = products.length;
                
                // Calculate today's sales
                const today = new Date().toISOString().split('T')[0];
                const todaySales = sales
                    .filter(s => s.date === today)
                    .reduce((total, sale) => total + sale.total, 0);
                
                document.getElementById('today-sales').textContent = `$${todaySales.toFixed(2)}`;
                
                // Calculate total debts
                const totalDebts = debts
                    .filter(d => d.status === 'unpaid')
                    .reduce((total, debt) => total + debt.amount, 0);
                
                document.getElementById('total-debts').textContent = `$${totalDebts.toFixed(2)}`;
                
                // Calculate total sales
                const totalSales = sales.reduce((total, sale) => total + sale.total, 0);
                document.getElementById('total-sales').textContent = `$${totalSales.toFixed(2)}`;
                
                // Update sales chart
                this.updateSalesChart();
            }
            
            updateSalesChart() {
                const sales = this.dataManager.getSales();
                const chartContainer = document.getElementById('sales-chart');
                
                // Clear existing chart
                chartContainer.innerHTML = '';
                
                // Group sales by date and calculate total for each date
                const salesByDate = {};
                sales.forEach(sale => {
                    if (!salesByDate[sale.date]) {
                        salesByDate[sale.date] = 0;
                    }
                    salesByDate[sale.date] += sale.total;
                });
                
                // Get the last 7 days
                const dates = [];
                for (let i = 6; i >= 0; i--) {
                    const date = new Date();
                    date.setDate(date.getDate() - i);
                    dates.push(date.toISOString().split('T')[0]);
                }
                
                // Create chart bars
                let maxValue = 0;
                dates.forEach(date => {
                    const value = salesByDate[date] || 0;
                    if (value > maxValue) maxValue = value;
                });
                
                dates.forEach(date => {
                    const value = salesByDate[date] || 0;
                    const height = maxValue > 0 ? (value / maxValue) * 100 : 0;
                    
                    const bar = document.createElement('div');
                    bar.className = 'chart-bar';
                    bar.style.height = `${height}%`;
                    
                    // Add animation delay for staggered effect
                    bar.style.animationDelay = `${Math.random() * 0.5}s`;
                    
                    const label = document.createElement('div');
                    label.className = 'chart-label';
                    label.textContent = new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
                    
                    const valueLabel = document.createElement('div');
                    valueLabel.className = 'chart-value';
                    valueLabel.textContent = `$${value.toFixed(0)}`;
                    
                    bar.appendChild(valueLabel);
                    bar.appendChild(label);
                    chartContainer.appendChild(bar);
                });
                
                // Store sales data for PDF export
                this.salesChartData = salesByDate;
            }
            
            // PDF Export Methods
            exportProductsPDF() {
                const products = this.dataManager.getProducts();
                PDFExportManager.exportProducts(products, 'Product List');
            }
            
            exportSalesPDF() {
                const sales = this.dataManager.getSales();
                PDFExportManager.exportSales(sales, 'Sales Report');
            }
            
            exportDebtsPDF() {
                const debts = this.dataManager.getDebts();
                PDFExportManager.exportDebts(debts, 'Customer Debts Report');
            }
            
            exportSalesChartPDF() {
                if (this.salesChartData) {
                    PDFExportManager.exportSalesChart(this.salesChartData, 'Sales Summary');
                } else {
                    this.showToast('No sales data available for export!', 'error');
                }
            }
            
            // Sidebar Management
            toggleSidebar() {
                const sidebar = document.querySelector('.sidebar');
                const mainContent = document.querySelector('.main-content');
                const toggleIcon = document.querySelector('.toggle-sidebar i');
                
                if (this.sidebarCollapsed) {
                    sidebar.classList.remove('collapsed');
                    mainContent.classList.remove('expanded');
                    toggleIcon.classList.remove('fa-chevron-right');
                    toggleIcon.classList.add('fa-chevron-left');
                } else {
                    sidebar.classList.add('collapsed');
                    mainContent.classList.add('expanded');
                    toggleIcon.classList.remove('fa-chevron-left');
                    toggleIcon.classList.add('fa-chevron-right');
                }
                
                this.sidebarCollapsed = !this.sidebarCollapsed;
            }
            
            toggleMobileMenu() {
                const sidebar = document.querySelector('.sidebar');
                sidebar.classList.toggle('show');
            }
            
            closeMobileMenu() {
                const sidebar = document.querySelector('.sidebar');
                sidebar.classList.remove('show');
            }
            
            // Toast Notification
            showToast(message, type = 'success') {
                const toast = document.getElementById('toast');
                toast.textContent = message;
                toast.className = 'toast';
                
                if (type === 'error') {
                    toast.classList.add('error');
                }
                
                toast.classList.add('show');
                
                setTimeout(() => {
                    toast.classList.remove('show');
                }, 3000);
            }
        }

        // Initialize the application
        document.addEventListener('DOMContentLoaded', () => {
            new UIController();
            
            // Set default date for sale and debt forms to today
            const today = new Date().toISOString().split('T')[0];
            document.getElementById('sale-date').value = today;
            document.getElementById('debt-date').value = today;
        });