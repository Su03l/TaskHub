// Dashboard JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Check authentication
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (isLoggedIn !== 'true') {
        window.location.href = 'login.html';
        return;
    }

    // Load user data
    loadUserData();
    
    // Initialize dashboard
    initializeDashboard();
    
    // Event listeners
    setupEventListeners();
    
    // Load dashboard data
    loadDashboardData();
});

function loadUserData() {
    const userData = JSON.parse(localStorage.getItem('user') || '{}');
    
    // Update user info in sidebar
    const userName = document.getElementById('userName');
    const userRole = document.getElementById('userRole');
    const userAvatar = document.getElementById('userAvatar');
    
    if (userName) userName.textContent = userData.name || 'أحمد محمد';
    if (userRole) userRole.textContent = getRoleText(userData.role || 'student');
    if (userAvatar && userData.avatar) userAvatar.src = userData.avatar;
}

function getRoleText(role) {
    const roles = {
        'student': 'طالب',
        'leader': 'قائد فريق',
        'supervisor': 'مشرف أكاديمي'
    };
    return roles[role] || 'طالب';
}

function initializeDashboard() {
    // Initialize theme
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.body.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    
    // Initialize sidebar
    initializeSidebar();
    
    // Initialize notifications
    initializeNotifications();
    
    // Initialize task checkboxes
    initializeTaskCheckboxes();
    

}

function setupEventListeners() {
    // Theme toggle
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    

    
    // Notifications
    const notificationsBtn = document.getElementById('notificationsBtn');
    const closeNotifications = document.getElementById('closeNotifications');
    
    if (notificationsBtn) {
        notificationsBtn.addEventListener('click', toggleNotifications);
    }
    
    if (closeNotifications) {
        closeNotifications.addEventListener('click', closeNotificationsPanel);
    }
    
    // User dropdown
    const userDropdownToggle = document.getElementById('userDropdownToggle');
    const userDropdownMenu = document.getElementById('userDropdownMenu');
    
    if (userDropdownToggle && userDropdownMenu) {
        userDropdownToggle.addEventListener('click', toggleUserDropdown);
    }
    
    // Logout
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }
    
    // Navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', handleNavigation);
    });
    
    // Close notifications when clicking outside
    document.addEventListener('click', function(e) {
        const notificationsPanel = document.getElementById('notificationsPanel');
        const notificationsBtn = document.getElementById('notificationsBtn');
        
        if (notificationsPanel && notificationsPanel.classList.contains('active')) {
            if (!notificationsPanel.contains(e.target) && !notificationsBtn.contains(e.target)) {
                closeNotificationsPanel();
            }
        }
        
        // Close user dropdown when clicking outside
        const userDropdownMenu = document.getElementById('userDropdownMenu');
        const userDropdownToggle = document.getElementById('userDropdownToggle');
        
        if (userDropdownMenu && userDropdownMenu.classList.contains('active')) {
            if (!userDropdownMenu.contains(e.target) && !userDropdownToggle.contains(e.target)) {
                closeUserDropdown();
            }
        }
    });
}

function initializeSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const sidebarToggle = document.getElementById('sidebarToggle');
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const sidebarOverlay = document.getElementById('sidebarOverlay');
    
    // Set active nav item based on current page
    const currentPage = window.location.pathname.split('/').pop() || 'dashboard.html';
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        const link = item.querySelector('.nav-link');
        if (link && link.getAttribute('href') === currentPage) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
    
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
    
    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            sidebar.classList.remove('active');
            sidebarOverlay.classList.remove('active');
        }
    });
}

function initializeNotifications() {
    // Load notifications from localStorage or use default
    const notifications = JSON.parse(localStorage.getItem('notifications') || '[]');
    if (notifications.length === 0) {
        // Add some demo notifications
        const demoNotifications = [
            {
                id: 1,
                title: 'مهمة جديدة',
                message: 'تم تعيين مهمة جديدة لك: "تصميم واجهة المستخدم"',
                time: 'منذ 5 دقائق',
                unread: true,
                icon: 'fas fa-bell'
            },
            {
                id: 2,
                title: 'موعد نهائي قريب',
                message: 'المهمة "كتابة التقرير" تنتهي غداً',
                time: 'منذ ساعة',
                unread: true,
                icon: 'fas fa-calendar'
            },
            {
                id: 3,
                title: 'تعليق جديد',
                message: 'أحمد محمد علق على مهمتك',
                time: 'منذ 3 ساعات',
                unread: false,
                icon: 'fas fa-comment'
            }
        ];
        localStorage.setItem('notifications', JSON.stringify(demoNotifications));
    }
    
    updateNotificationBadge();
}

function initializeTaskCheckboxes() {
    const taskCheckboxes = document.querySelectorAll('.task-checkbox input[type="checkbox"]');
    taskCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            handleTaskToggle(this);
        });
    });
}

function toggleTheme() {
    const currentTheme = document.body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        const icon = themeToggle.querySelector('i');
        if (theme === 'dark') {
            icon.className = 'fas fa-sun';
        } else {
            icon.className = 'fas fa-moon';
        }
    }
}

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    
    // On desktop, toggle collapsed state
    if (window.innerWidth > 768) {
        sidebar.classList.toggle('collapsed');
    } else {
        // On mobile, toggle active state
        sidebar.classList.toggle('active');
    }
}

function toggleNotifications() {
    const notificationsPanel = document.getElementById('notificationsPanel');
    notificationsPanel.classList.toggle('active');
}

function closeNotificationsPanel() {
    const notificationsPanel = document.getElementById('notificationsPanel');
    notificationsPanel.classList.remove('active');
}

function toggleUserDropdown() {
    const userDropdownMenu = document.getElementById('userDropdownMenu');
    userDropdownMenu.classList.toggle('active');
}

function closeUserDropdown() {
    const userDropdownMenu = document.getElementById('userDropdownMenu');
    userDropdownMenu.classList.remove('active');
}

function handleLogout() {
    // Show confirmation dialog
    if (confirm('هل أنت متأكد من تسجيل الخروج؟')) {
        // Clear user data
        localStorage.removeItem('user');
        localStorage.removeItem('isLoggedIn');
        
        // Redirect to login page
        window.location.href = 'login.html';
    }
}

function handleNavigation(e) {
    const link = e.currentTarget;
    const href = link.getAttribute('href');
    
    // Update active nav item
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => item.classList.remove('active'));
    link.closest('.nav-item').classList.add('active');
    
    // Close sidebar on mobile
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebarOverlay');
    if (window.innerWidth <= 768) {
        sidebar.classList.remove('active');
        sidebarOverlay.classList.remove('active');
    }
}

function handleTaskToggle(checkbox) {
    const taskItem = checkbox.closest('.task-item');
    const taskTitle = taskItem.querySelector('h4').textContent;
    
    if (checkbox.checked) {
        // Mark task as completed
        taskItem.style.opacity = '0.6';
        showNotification(`تم إكمال المهمة: ${taskTitle}`, 'success');
        
        // Update stats
        updateTaskStats(1);
    } else {
        // Mark task as incomplete
        taskItem.style.opacity = '1';
        showNotification(`تم إلغاء إكمال المهمة: ${taskTitle}`, 'info');
        
        // Update stats
        updateTaskStats(-1);
    }
}

function updateTaskStats(change) {
    // Update completed tasks count
    const completedTasksStat = document.querySelector('.stat-card:nth-child(2) .stat-content h3');
    if (completedTasksStat) {
        const currentCount = parseInt(completedTasksStat.textContent);
        completedTasksStat.textContent = currentCount + change;
    }
}

function loadDashboardData() {
    // Load projects data
    loadProjectsData();
    
    // Load tasks data
    loadTasksData();
    
    // Load activity data
    loadActivityData();
    
    // Update stats
    updateStats();
}

function loadProjectsData() {
    // This would typically load from an API
    // For now, we'll use the static data in the HTML
    console.log('Loading projects data...');
}

function loadTasksData() {
    // This would typically load from an API
    // For now, we'll use the static data in the HTML
    console.log('Loading tasks data...');
}

function loadActivityData() {
    // This would typically load from an API
    // For now, we'll use the static data in the HTML
    console.log('Loading activity data...');
}

function updateStats() {
    // Animate stats counters
    const statNumbers = document.querySelectorAll('.stat-content h3');
    statNumbers.forEach(stat => {
        const finalValue = parseInt(stat.textContent);
        animateCounter(stat, 0, finalValue, 2000);
    });
}

function animateCounter(element, start, end, duration) {
    const startTime = performance.now();
    
    function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const current = Math.floor(start + (end - start) * progress);
        element.textContent = current;
        
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        }
    }
    
    requestAnimationFrame(updateCounter);
}

function updateNotificationBadge() {
    const notifications = JSON.parse(localStorage.getItem('notifications') || '[]');
    const unreadCount = notifications.filter(n => n.unread).length;
    
    const badge = document.querySelector('.badge');
    if (badge) {
        if (unreadCount > 0) {
            badge.textContent = unreadCount;
            badge.style.display = 'block';
        } else {
            badge.style.display = 'none';
        }
    }
}

function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${getNotificationIcon(type)}"></i>
            <span>${message}</span>
            <button class="notification-close">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease-in-out;
        max-width: 400px;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

function getNotificationIcon(type) {
    switch (type) {
        case 'success': return 'fa-check-circle';
        case 'error': return 'fa-exclamation-circle';
        case 'warning': return 'fa-exclamation-triangle';
        default: return 'fa-info-circle';
    }
}

function getNotificationColor(type) {
    switch (type) {
        case 'success': return '#10b981';
        case 'error': return '#ef4444';
        case 'warning': return '#f59e0b';
        default: return '#3b82f6';
    }
}

// Add loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});

// Add CSS for loading animation
const style = document.createElement('style');
style.textContent = `
    body:not(.loaded) {
        overflow: hidden;
    }
    
    body:not(.loaded)::before {
        content: '';
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: var(--bg-primary);
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    body:not(.loaded)::after {
        content: '';
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 50px;
        height: 50px;
        border: 3px solid var(--border-color);
        border-top: 3px solid var(--primary-color);
        border-radius: 50%;
        animation: spin 1s linear infinite;
        z-index: 10000;
    }
    
    @keyframes spin {
        0% { transform: translate(-50%, -50%) rotate(0deg); }
        100% { transform: translate(-50%, -50%) rotate(360deg); }
    }
`;
document.head.appendChild(style);

 