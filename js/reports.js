// Reports Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initializeReports();
    initializeSidebar();
});

// Sidebar functionality
function initializeSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const sidebarToggle = document.getElementById('sidebarToggle');
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const sidebarOverlay = document.getElementById('sidebarOverlay');
    
    // Desktop sidebar toggle
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', function() {
            sidebar.classList.toggle('collapsed');
        });
    }
    
    // Mobile menu toggle
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            sidebar.classList.add('active');
            sidebarOverlay.classList.add('active');
        });
    }
    
    // Close sidebar when clicking overlay
    if (sidebarOverlay) {
        sidebarOverlay.addEventListener('click', function() {
            sidebar.classList.remove('active');
            sidebarOverlay.classList.remove('active');
        });
    }
    
    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 768) {
            if (!e.target.closest('.sidebar') && !e.target.closest('.mobile-menu-toggle')) {
                sidebar.classList.remove('active');
                sidebarOverlay.classList.remove('active');
            }
        }
    });
    
    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            sidebar.classList.remove('active');
            sidebarOverlay.classList.remove('active');
        }
    });
    
    // Handle user avatar click in collapsed sidebar
    const userAvatar = document.querySelector('.user-avatar');
    if (userAvatar) {
        userAvatar.addEventListener('click', function(e) {
            if (sidebar.classList.contains('collapsed')) {
                e.preventDefault();
                e.stopPropagation();
                const userDropdownMenu = document.getElementById('userDropdownMenu');
                if (userDropdownMenu) {
                    userDropdownMenu.classList.toggle('active');
                }
            }
        });
    }
}

let charts = {};

function initializeReports() {
    setupDateRangePicker();
    setupQuickPeriods();
    setupExportReport();
    initializeCharts();
    updateReportData();
}

// Setup Date Range Picker
function setupDateRangePicker() {
    const startDate = document.getElementById('startDate');
    const endDate = document.getElementById('endDate');
    const generateBtn = document.getElementById('generateReportBtn');

    // Set default dates (current month)
    const now = new Date();
    const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
    const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    startDate.value = formatDateForInput(firstDay);
    endDate.value = formatDateForInput(lastDay);

    generateBtn.addEventListener('click', () => {
        updateReportData();
    });

    // Validate date range
    startDate.addEventListener('change', validateDateRange);
    endDate.addEventListener('change', validateDateRange);
}

// Setup Quick Period Buttons
function setupQuickPeriods() {
    const periodButtons = document.querySelectorAll('.btn-period');
    
    periodButtons.forEach(button => {
        button.addEventListener('click', () => {
            const period = button.getAttribute('data-period');
            
            // Remove active class from all buttons
            periodButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            // Set date range based on period
            setDateRangeForPeriod(period);
            
            // Update report data
            updateReportData();
        });
    });
}

// Setup Export Report
function setupExportReport() {
    const exportBtn = document.getElementById('exportReportBtn');
    
    exportBtn.addEventListener('click', () => {
        exportReport();
    });
}

// Initialize Charts
function initializeCharts() {
    // Projects Progress Chart (Doughnut)
    const projectsCtx = document.getElementById('projectsProgressChart').getContext('2d');
    charts.projectsProgress = new Chart(projectsCtx, {
        type: 'doughnut',
        data: {
            labels: ['مكتمل', 'قيد التنفيذ', 'قيد الانتظار'],
            datasets: [{
                data: [1, 2, 1],
                backgroundColor: [
                    '#16a34a',
                    '#2563eb',
                    '#d97706'
                ],
                borderWidth: 0,
                cutout: '60%'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        usePointStyle: true,
                        padding: 20,
                        font: {
                            size: 12
                        }
                    }
                }
            }
        }
    });

    // Tasks Progress Chart (Bar)
    const tasksCtx = document.getElementById('tasksProgressChart').getContext('2d');
    charts.tasksProgress = new Chart(tasksCtx, {
        type: 'bar',
        data: {
            labels: ['نظام إدارة المكتبة', 'تطبيق الموبايل', 'موقع التجارة الإلكترونية'],
            datasets: [{
                label: 'المهام المكتملة',
                data: [12, 8, 20],
                backgroundColor: '#16a34a',
                borderRadius: 4
            }, {
                label: 'المهام المتبقية',
                data: [4, 7, 0],
                backgroundColor: '#d97706',
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        padding: 20
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 25
                }
            }
        }
    });

    // Team Activity Chart (Line)
    const teamCtx = document.getElementById('teamActivityChart').getContext('2d');
    charts.teamActivity = new Chart(teamCtx, {
        type: 'line',
        data: {
            labels: ['الأسبوع 1', 'الأسبوع 2', 'الأسبوع 3', 'الأسبوع 4'],
            datasets: [{
                label: 'المهام المكتملة',
                data: [5, 8, 12, 18],
                borderColor: '#2563eb',
                backgroundColor: 'rgba(37, 99, 235, 0.1)',
                tension: 0.4,
                fill: true
            }, {
                label: 'المهام الجديدة',
                data: [8, 10, 15, 12],
                borderColor: '#16a34a',
                backgroundColor: 'rgba(22, 163, 74, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        padding: 20
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });

    // Monthly Progress Chart (Area)
    const monthlyCtx = document.getElementById('monthlyProgressChart').getContext('2d');
    charts.monthlyProgress = new Chart(monthlyCtx, {
        type: 'line',
        data: {
            labels: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
            datasets: [{
                label: 'معدل الإنجاز (%)',
                data: [65, 70, 75, 80, 78, 82, 85, 88, 90, 87, 85, 88],
                borderColor: '#16a34a',
                backgroundColor: 'rgba(22, 163, 74, 0.2)',
                tension: 0.4,
                fill: true,
                pointBackgroundColor: '#16a34a',
                pointBorderColor: '#ffffff',
                pointBorderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        padding: 20
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                }
            }
        }
    });
}

// Update Report Data
function updateReportData() {
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    
    // In a real app, you would fetch data from the server based on date range
    console.log('Updating report data for period:', startDate, 'to', endDate);
    
    // Simulate data update
    updateChartsData();
    updateStatsData();
    showNotification('تم تحديث التقرير بنجاح', 'success');
}

// Update Charts Data
function updateChartsData() {
    // Simulate new data
    const newProjectsData = [Math.floor(Math.random() * 3) + 1, Math.floor(Math.random() * 3) + 1, Math.floor(Math.random() * 2) + 1];
    const newTasksData = [
        Math.floor(Math.random() * 15) + 8,
        Math.floor(Math.random() * 12) + 5,
        Math.floor(Math.random() * 20) + 15
    ];
    const newTasksRemaining = [
        Math.floor(Math.random() * 8) + 2,
        Math.floor(Math.random() * 10) + 3,
        Math.floor(Math.random() * 5) + 1
    ];

    // Update projects chart
    charts.projectsProgress.data.datasets[0].data = newProjectsData;
    charts.projectsProgress.update();

    // Update tasks chart
    charts.tasksProgress.data.datasets[0].data = newTasksData;
    charts.tasksProgress.data.datasets[1].data = newTasksRemaining;
    charts.tasksProgress.update();

    // Update team activity chart with new weekly data
    const newWeeklyData = [
        Math.floor(Math.random() * 10) + 5,
        Math.floor(Math.random() * 10) + 8,
        Math.floor(Math.random() * 10) + 10,
        Math.floor(Math.random() * 10) + 15
    ];
    charts.teamActivity.data.datasets[0].data = newWeeklyData;
    charts.teamActivity.update();
}

// Update Stats Data
function updateStatsData() {
    // Update overview stats
    const statCards = document.querySelectorAll('.stat-card h3');
    const trends = document.querySelectorAll('.stat-trend span');
    
    // Simulate new stats
    const newStats = [
        Math.floor(Math.random() * 5) + 2,
        Math.floor(Math.random() * 30) + 20,
        Math.floor(Math.random() * 25) + 15,
        Math.floor(Math.random() * 10) + 5
    ];

    statCards.forEach((card, index) => {
        const oldValue = parseInt(card.textContent);
        const newValue = newStats[index];
        card.textContent = newValue;
        
        // Update trend
        const trend = trends[index];
        const difference = newValue - oldValue;
        if (difference > 0) {
            trend.textContent = `+${difference}`;
            trend.parentElement.className = 'stat-trend positive';
        } else if (difference < 0) {
            trend.textContent = `${difference}`;
            trend.parentElement.className = 'stat-trend negative';
        } else {
            trend.textContent = '0';
            trend.parentElement.className = 'stat-trend';
        }
    });
}

// Set Date Range for Period
function setDateRangeForPeriod(period) {
    const startDate = document.getElementById('startDate');
    const endDate = document.getElementById('endDate');
    const now = new Date();
    
    let start, end;
    
    switch(period) {
        case 'week':
            start = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
            end = now;
            break;
        case 'month':
            start = new Date(now.getFullYear(), now.getMonth(), 1);
            end = new Date(now.getFullYear(), now.getMonth() + 1, 0);
            break;
        case 'quarter':
            const quarter = Math.floor(now.getMonth() / 3);
            start = new Date(now.getFullYear(), quarter * 3, 1);
            end = new Date(now.getFullYear(), (quarter + 1) * 3, 0);
            break;
        case 'year':
            start = new Date(now.getFullYear(), 0, 1);
            end = new Date(now.getFullYear(), 11, 31);
            break;
        default:
            return;
    }
    
    startDate.value = formatDateForInput(start);
    endDate.value = formatDateForInput(end);
}

// Validate Date Range
function validateDateRange() {
    const startDate = document.getElementById('startDate');
    const endDate = document.getElementById('endDate');
    
    if (startDate.value && endDate.value) {
        const start = new Date(startDate.value);
        const end = new Date(endDate.value);
        
        if (start > end) {
            showNotification('تاريخ البداية يجب أن يكون قبل تاريخ النهاية', 'error');
            endDate.value = formatDateForInput(new Date(start.getTime() + 30 * 24 * 60 * 60 * 1000));
        }
    }
}

// Export Report
function exportReport() {
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    
    // In a real app, you would generate and download a PDF/Excel report
    console.log('Exporting report for period:', startDate, 'to', endDate);
    
    // Simulate export
    showNotification('جاري تصدير التقرير...', 'info');
    
    setTimeout(() => {
        showNotification('تم تصدير التقرير بنجاح', 'success');
    }, 2000);
}

// Helper Functions
function formatDateForInput(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

// Notification function
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${getNotificationIcon(type)}"></i>
        <span>${message}</span>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 14px;
        animation: slideIn 0.3s ease;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

function getNotificationIcon(type) {
    const icons = {
        success: 'check-circle',
        error: 'exclamation-circle',
        warning: 'exclamation-triangle',
        info: 'info-circle'
    };
    return icons[type] || 'info-circle';
}

function getNotificationColor(type) {
    const colors = {
        success: '#16a34a',
        error: '#dc2626',
        warning: '#d97706',
        info: '#2563eb'
    };
    return colors[type] || '#2563eb';
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
