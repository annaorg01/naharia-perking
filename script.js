// Sample data for parking reports
const parkingReports = [
    {
        id: 1,
        reportNumber: "NH-2024-001234",
        vehicleNumber: "12-345-67",
        vehicleDetails: "טויוטה קורולה לבן",
        location: "רחוב הרצל 15",
        originalFine: 250,
        appealAmount: 100,
        status: "approved",
        date: "2024-01-15",
        issueTime: "14:30",
        officer: "משה לוי",
        violation: "חניה בחניית נכים",
        appealReason: "בעל תג נכה תקף",
        appealDate: "2024-01-20"
    },
    {
        id: 2,
        reportNumber: "NH-2024-001235",
        vehicleNumber: "23-456-78",
        vehicleDetails: "הונדה סיוויק כחול",
        location: "רחוב בן גוריון 8",
        originalFine: 100,
        appealAmount: 0,
        status: "rejected",
        date: "2024-01-16",
        issueTime: "09:15",
        officer: "רחל כהן",
        violation: "חניה על מדרכה",
        appealReason: "טען שלא היה מקום חניה",
        appealDate: "2024-01-22"
    },
    {
        id: 3,
        reportNumber: "NH-2024-001236",
        vehicleNumber: "34-567-89",
        vehicleDetails: "מזדה 3 אדום",
        location: "רחוב הנשיא 22",
        originalFine: 150,
        appealAmount: 75,
        status: "pending",
        date: "2024-01-17",
        issueTime: "16:45",
        officer: "יוסי דוד",
        violation: "חניה בתשלום ללא כרטיס",
        appealReason: "בדיקת תקינות מכונת התשלום",
        appealDate: "2024-01-25"
    },
    {
        id: 4,
        reportNumber: "NH-2024-001237",
        vehicleNumber: "45-678-90",
        vehicleDetails: "פולקסווגן גולף שחור",
        location: "רחוב הגליל 5",
        originalFine: 200,
        appealAmount: 200,
        status: "approved",
        date: "2024-01-18",
        issueTime: "11:20",
        officer: "שרה אברהם",
        violation: "חניה כפולה",
        appealReason: "מצב חירום רפואי",
        appealDate: "2024-01-23"
    },
    {
        id: 5,
        reportNumber: "NH-2024-001238",
        vehicleNumber: "56-789-01",
        vehicleDetails: "ניסן מיקרה לבן",
        location: "רחוב הכרמל 12",
        originalFine: 100,
        appealAmount: 0,
        status: "rejected",
        date: "2024-01-19",
        issueTime: "13:10",
        officer: "אבי מזרחי",
        violation: "חניה בתחנת אוטובוס",
        appealReason: "טען שלא ראה את השלט",
        appealDate: "2024-01-26"
    },
    {
        id: 6,
        reportNumber: "NH-2024-001239",
        vehicleNumber: "67-890-12",
        vehicleDetails: "קיה ריו כסוף",
        location: "רחוב הירדן 18",
        originalFine: 150,
        appealAmount: 50,
        status: "pending",
        date: "2024-01-20",
        issueTime: "15:30",
        officer: "דנה גולן",
        violation: "חניה בשעות איסור",
        appealReason: "בדיקת שלטי האיסור",
        appealDate: "2024-01-27"
    },
    {
        id: 7,
        reportNumber: "NH-2024-001240",
        vehicleNumber: "78-901-23",
        vehicleDetails: "סקודה אוקטביה ירוק",
        location: "רחוב הדקל 7",
        originalFine: 300,
        appealAmount: 0,
        status: "rejected",
        date: "2024-01-21",
        issueTime: "08:45",
        officer: "עמי רוזן",
        violation: "חניה בכביש ראשי",
        appealReason: "טען שהיה תקלה ברכב",
        appealDate: "2024-01-28"
    },
    {
        id: 8,
        reportNumber: "NH-2024-001241",
        vehicleNumber: "89-012-34",
        vehicleDetails: "רנו קליאו כחול",
        location: "רחוב הזית 3",
        originalFine: 120,
        appealAmount: 60,
        status: "pending",
        date: "2024-01-22",
        issueTime: "12:15",
        officer: "תמר לוי",
        violation: "חניה ללא תשלום",
        appealReason: "בדיקת תקלה במכונה",
        appealDate: "2024-01-29"
    }
];

// Global variables
let currentData = [...parkingReports];
let currentSort = { field: null, direction: 'asc' };

// DOM elements
const searchInput = document.getElementById('searchInput');
const tableBody = document.getElementById('tableBody');
const filterButtons = document.querySelectorAll('.filter-btn');
const sortableHeaders = document.querySelectorAll('.sortable');
const modal = document.getElementById('reportModal');
const modalBody = document.getElementById('modalBody');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    renderTable(currentData);
    setupEventListeners();
    updateStats();
});

// Setup event listeners
function setupEventListeners() {
    // Search functionality
    searchInput.addEventListener('input', handleSearch);
    
    // Filter buttons
    filterButtons.forEach(btn => {
        btn.addEventListener('click', handleFilter);
    });
    
    // Sortable headers
    sortableHeaders.forEach(header => {
        header.addEventListener('click', handleSort);
    });
    
    // Modal close on outside click
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
}

// Handle search functionality
function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase().trim();
    
    if (searchTerm === '') {
        currentData = [...parkingReports];
    } else {
        currentData = parkingReports.filter(report => 
            report.vehicleNumber.toLowerCase().includes(searchTerm) ||
            report.reportNumber.toLowerCase().includes(searchTerm) ||
            report.vehicleDetails.toLowerCase().includes(searchTerm) ||
            report.location.toLowerCase().includes(searchTerm)
        );
    }
    
    renderTable(currentData);
}

// Handle filter functionality
function handleFilter(e) {
    const status = e.target.dataset.status;
    
    // Update active filter button
    filterButtons.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    
    // Filter data
    if (status === 'all') {
        currentData = [...parkingReports];
    } else {
        currentData = parkingReports.filter(report => report.status === status);
    }
    
    renderTable(currentData);
}

// Handle sorting functionality
function handleSort(e) {
    const header = e.currentTarget;
    const field = header.dataset.sort;
    
    // Determine sort direction
    if (currentSort.field === field) {
        currentSort.direction = currentSort.direction === 'asc' ? 'desc' : 'asc';
    } else {
        currentSort.field = field;
        currentSort.direction = 'asc';
    }
    
    // Sort data
    currentData.sort((a, b) => {
        let aValue = a[field];
        let bValue = b[field];
        
        // Handle numeric fields
        if (field === 'originalFine' || field === 'appealAmount') {
            aValue = parseFloat(aValue);
            bValue = parseFloat(bValue);
        }
        
        // Handle date fields
        if (field === 'date') {
            aValue = new Date(aValue);
            bValue = new Date(bValue);
        }
        
        // Compare values
        if (aValue < bValue) {
            return currentSort.direction === 'asc' ? -1 : 1;
        }
        if (aValue > bValue) {
            return currentSort.direction === 'asc' ? 1 : -1;
        }
        return 0;
    });
    
    // Update sort indicators
    updateSortIndicators(header, currentSort.direction);
    
    renderTable(currentData);
}

// Update sort indicators
function updateSortIndicators(activeHeader, direction) {
    // Reset all sort indicators
    sortableHeaders.forEach(header => {
        const icon = header.querySelector('i');
        icon.className = 'fas fa-sort';
    });
    
    // Set active sort indicator
    const activeIcon = activeHeader.querySelector('i');
    activeIcon.className = direction === 'asc' ? 'fas fa-sort-up' : 'fas fa-sort-down';
}

// Render table with data
function renderTable(data) {
    if (data.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="9" style="text-align: center; padding: 2rem; color: var(--text-light);">
                    <i class="fas fa-search" style="font-size: 2rem; margin-bottom: 1rem; display: block;"></i>
                    לא נמצאו תוצאות
                </td>
            </tr>
        `;
        return;
    }
    
    tableBody.innerHTML = data.map(report => `
        <tr class="table-row" data-id="${report.id}">
            <td>${report.reportNumber}</td>
            <td style="font-weight: 600;">${report.vehicleNumber}</td>
            <td>${report.vehicleDetails}</td>
            <td>${report.location}</td>
            <td style="font-weight: 600; color: var(--danger-color);">₪${report.originalFine}</td>
            <td style="font-weight: 600; color: var(--success-color);">₪${report.appealAmount}</td>
            <td>${getStatusBadge(report.status)}</td>
            <td>${formatDate(report.date)}</td>
            <td class="table-actions-cell">
                <button class="btn-small btn-view" onclick="viewReport(${report.id})">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="btn-small btn-edit" onclick="editReport(${report.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-small btn-delete" onclick="deleteReport(${report.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

// Get status badge HTML
function getStatusBadge(status) {
    const statusMap = {
        'approved': { text: 'מאושר', class: 'status-badge--approved' },
        'pending': { text: 'נתון לדיון', class: 'status-badge--pending' },
        'rejected': { text: 'אין סיכוי לערעור', class: 'status-badge--rejected' }
    };
    
    const statusInfo = statusMap[status] || { text: status, class: '' };
    return `<span class="status-badge ${statusInfo.class}">${statusInfo.text}</span>`;
}

// Format date for display
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('he-IL');
}

// Update statistics
function updateStats() {
    const total = parkingReports.length;
    const approved = parkingReports.filter(r => r.status === 'approved').length;
    const pending = parkingReports.filter(r => r.status === 'pending').length;
    const rejected = parkingReports.filter(r => r.status === 'rejected').length;
    
    // Update stat cards (these would be updated in a real application)
    console.log('Stats:', { total, approved, pending, rejected });
}

// View report details
function viewReport(id) {
    const report = parkingReports.find(r => r.id === id);
    if (!report) return;
    
    modalBody.innerHTML = `
        <div class="report-details">
            <div class="detail-grid">
                <div class="detail-item">
                    <label>מספר דוח:</label>
                    <span>${report.reportNumber}</span>
                </div>
                <div class="detail-item">
                    <label>מספר רכב:</label>
                    <span style="font-weight: 600;">${report.vehicleNumber}</span>
                </div>
                <div class="detail-item">
                    <label>פרטי רכב:</label>
                    <span>${report.vehicleDetails}</span>
                </div>
                <div class="detail-item">
                    <label>מיקום:</label>
                    <span>${report.location}</span>
                </div>
                <div class="detail-item">
                    <label>תאריך ושעה:</label>
                    <span>${formatDate(report.date)} בשעה ${report.issueTime}</span>
                </div>
                <div class="detail-item">
                    <label>קצין מוציא:</label>
                    <span>${report.officer}</span>
                </div>
                <div class="detail-item">
                    <label>סוג עבירה:</label>
                    <span>${report.violation}</span>
                </div>
                <div class="detail-item">
                    <label>קנס מקורי:</label>
                    <span style="font-weight: 600; color: var(--danger-color);">₪${report.originalFine}</span>
                </div>
                <div class="detail-item">
                    <label>סכום ערעור:</label>
                    <span style="font-weight: 600; color: var(--success-color);">₪${report.appealAmount}</span>
                </div>
                <div class="detail-item">
                    <label>סטטוס:</label>
                    <span>${getStatusBadge(report.status)}</span>
                </div>
                <div class="detail-item">
                    <label>סיבת ערעור:</label>
                    <span>${report.appealReason}</span>
                </div>
                <div class="detail-item">
                    <label>תאריך ערעור:</label>
                    <span>${formatDate(report.appealDate)}</span>
                </div>
            </div>
        </div>
        
        <style>
            .report-details {
                margin-top: 1rem;
            }
            
            .detail-grid {
                display: grid;
                grid-template-columns: 1fr;
                gap: 1rem;
            }
            
            .detail-item {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 0.75rem;
                background-color: var(--bg-secondary);
                border-radius: var(--border-radius);
            }
            
            .detail-item label {
                font-weight: 600;
                color: var(--text-secondary);
                margin-left: 1rem;
            }
            
            .detail-item span {
                color: var(--text-primary);
            }
            
            @media (min-width: 768px) {
                .detail-grid {
                    grid-template-columns: 1fr 1fr;
                }
            }
        </style>
    `;
    
    showModal();
}

// Edit report (placeholder)
function editReport(id) {
    alert(`עריכת דוח מספר ${id} - פונקציונליות זו תמומש בהמשך`);
}

// Delete report (placeholder)
function deleteReport(id) {
    if (confirm('האם אתה בטוח שברצונך למחוק דוח זה?')) {
        const index = parkingReports.findIndex(r => r.id === id);
        if (index > -1) {
            parkingReports.splice(index, 1);
            currentData = [...parkingReports];
            renderTable(currentData);
            updateStats();
        }
    }
}

// Show modal
function showModal() {
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

// Close modal
function closeModal() {
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modal.classList.contains('show')) {
        closeModal();
    }
});

// Add some interactive animations
document.addEventListener('DOMContentLoaded', function() {
    // Animate stat cards on load
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
    
    // Add loading animation to table
    const tableContainer = document.querySelector('.table-container');
    tableContainer.style.opacity = '0';
    tableContainer.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        tableContainer.style.transition = 'all 0.5s ease';
        tableContainer.style.opacity = '1';
        tableContainer.style.transform = 'translateY(0)';
    }, 400);
});
