// Tasks Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initializeSidebar();
    
    // Modal elements
    const addTaskBtn = document.getElementById('addTaskBtn');
    const addTaskModal = document.getElementById('addTaskModal');
    const closeModal = document.getElementById('closeModal');
    const cancelTask = document.getElementById('cancelTask');
    const addTaskForm = document.getElementById('addTaskForm');

    // Filter elements
    const filterBtns = document.querySelectorAll('.filter-btn');
    const taskItems = document.querySelectorAll('.task-item');

    // Open modal functions
    function openModal() {
        addTaskModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModalFunc() {
        addTaskModal.classList.remove('active');
        document.body.style.overflow = 'auto';
        addTaskForm.reset();
    }

    // Event listeners
    if (addTaskBtn) {
        addTaskBtn.addEventListener('click', openModal);
    }

    if (closeModal) {
        closeModal.addEventListener('click', closeModalFunc);
    }

    if (cancelTask) {
        cancelTask.addEventListener('click', closeModalFunc);
    }

    // Close modal when clicking outside
    if (addTaskModal) {
        addTaskModal.addEventListener('click', function(e) {
            if (e.target === addTaskModal) {
                closeModalFunc();
            }
        });
    }

    // Handle form submission
    if (addTaskForm) {
        addTaskForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(addTaskForm);
            const taskTitle = formData.get('taskTitle');
            const taskDescription = formData.get('taskDescription');
            const taskProject = formData.get('taskProject');
            const taskAssignee = formData.get('taskAssignee');
            const taskPriority = formData.get('taskPriority');
            const taskDueDate = formData.get('taskDueDate');

            // Create new task item
            createTaskItem(taskTitle, taskDescription, taskProject, taskAssignee, taskPriority, taskDueDate);
            
            // Close modal
            closeModalFunc();
            
            // Show success notification
            showNotification('تم إضافة المهمة بنجاح!', 'success');
        });
    }

    // Filter functionality
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Filter tasks
            taskItems.forEach(item => {
                const status = item.getAttribute('data-status');
                if (filter === 'all' || status === filter) {
                    item.style.display = 'flex';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // Task checkbox functionality
    const taskCheckboxes = document.querySelectorAll('.task-checkbox input[type="checkbox"]');
    taskCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const taskItem = this.closest('.task-item');
            if (this.checked) {
                taskItem.classList.add('completed');
                taskItem.setAttribute('data-status', 'completed');
            } else {
                taskItem.classList.remove('completed');
                taskItem.setAttribute('data-status', 'todo');
            }
        });
    });

    // Create new task item
    function createTaskItem(title, description, project, assignee, priority, dueDate) {
        const tasksList = document.querySelector('.tasks-list');
        
        const newTaskItem = document.createElement('div');
        newTaskItem.className = 'task-item';
        newTaskItem.setAttribute('data-status', 'todo');
        
        const priorityText = {
            'low': 'منخفضة',
            'medium': 'متوسطة',
            'high': 'عالية'
        };
        
        const priorityClass = {
            'low': 'low',
            'medium': 'medium',
            'high': 'high'
        };

        const projectText = {
            'library': 'نظام إدارة المكتبة',
            'mobile': 'تطبيق الموبايل التعليمي',
            'ecommerce': 'موقع التجارة الإلكترونية'
        };

        const assigneeText = {
            'ahmed': 'أحمد محمد',
            'sara': 'سارة أحمد',
            'mohamed': 'محمد علي',
            'fatima': 'فاطمة حسن'
        };

        newTaskItem.innerHTML = `
            <div class="task-checkbox">
                <input type="checkbox" id="task${Date.now()}">
                <label for="task${Date.now()}"></label>
            </div>
            <div class="task-content">
                <div class="task-header">
                    <h3>${title}</h3>
                    <div class="task-priority ${priorityClass[priority]}">${priorityText[priority]}</div>
                </div>
                <p>${description}</p>
                <div class="task-meta">
                    <div class="meta-item">
                        <i class="fas fa-calendar"></i>
                        <span>ينتهي في ${formatDate(dueDate)}</span>
                    </div>
                    <div class="meta-item">
                        <i class="fas fa-user"></i>
                        <span>${assigneeText[assignee] || assignee}</span>
                    </div>
                    <div class="meta-item">
                        <i class="fas fa-project-diagram"></i>
                        <span>${projectText[project] || project}</span>
                    </div>
                </div>
            </div>
            <div class="task-actions">
                <button class="action-btn" title="تعديل">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="action-btn" title="حذف">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;

        // Add to tasks list
        tasksList.appendChild(newTaskItem);

        // Add checkbox functionality to new task
        const newCheckbox = newTaskItem.querySelector('input[type="checkbox"]');
        newCheckbox.addEventListener('change', function() {
            if (this.checked) {
                newTaskItem.classList.add('completed');
                newTaskItem.setAttribute('data-status', 'completed');
            } else {
                newTaskItem.classList.remove('completed');
                newTaskItem.setAttribute('data-status', 'todo');
            }
        });
    }

    // Format date
    function formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('ar-SA', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }

    // Notification system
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
