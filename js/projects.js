// Projects Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initializeProjects();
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

function initializeProjects() {
    setupProjectCards();
    setupAddProjectModal();
    setupProjectDetailModal();
    setupTabNavigation();
    setupProjectMenus();
    setupViewProjectButtons();
    setupEditProjectModal();
    setupDeleteProjectModal();
}

// Project Cards Click Handler
function setupProjectCards() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('click', function(e) {
            // Don't trigger if clicking on the menu button or view button
            if (e.target.closest('.project-menu') || e.target.closest('.view-project-btn')) {
                return;
            }
            
            const projectId = this.getAttribute('data-project-id');
            showProjectDetail(projectId);
        });
    });
}

// Project Data (in a real app, this would come from an API)
const projectData = {
    '1': {
        title: 'نظام إدارة المكتبة',
        description: 'تطوير نظام متكامل لإدارة المكتبة الجامعية مع قاعدة بيانات شاملة. يتضمن النظام إدارة الكتب، المستعيرين، الإعارات، والتقارير. يتم تطوير النظام باستخدام أحدث التقنيات لضمان الأداء العالي والأمان.',
        status: 'active',
        progress: 75,
        startDate: '1 ديسمبر 2024',
        endDate: '15 ديسمبر 2024',
        members: '4 أعضاء',
        tasks: '12 من 16',
        tasksList: [
            { title: 'تصميم قاعدة البيانات', assignee: 'أحمد محمد', completed: true, date: 'تم الإنجاز في 5 ديسمبر' },
            { title: 'تطوير واجهة المستخدم', assignee: 'فاطمة علي', completed: false, date: 'ينتهي في 12 ديسمبر' },
            { title: 'اختبار النظام', assignee: 'محمد أحمد', completed: false, date: 'ينتهي في 14 ديسمبر' },
            { title: 'توثيق النظام', assignee: 'سارة محمد', completed: false, date: 'ينتهي في 15 ديسمبر' }
        ],
        team: [
            { name: 'أحمد محمد', role: 'مطور الواجهة الأمامية', status: 'online', avatar: 'https://via.placeholder.com/40' },
            { name: 'فاطمة علي', role: 'مطور الواجهة الخلفية', status: 'online', avatar: 'https://via.placeholder.com/40' },
            { name: 'محمد أحمد', role: 'مختبر البرمجيات', status: 'offline', avatar: 'https://via.placeholder.com/40' },
            { name: 'سارة محمد', role: 'مدير المشروع', status: 'online', avatar: 'https://via.placeholder.com/40' }
        ],
        files: [
            { name: 'مخطط المشروع.pdf', type: 'pdf', date: 'تم رفعه في 1 ديسمبر' },
            { name: 'كود المصدر.zip', type: 'code', date: 'تم رفعه في 3 ديسمبر' },
            { name: 'وثائق النظام.docx', type: 'doc', date: 'تم رفعه في 5 ديسمبر' }
        ],
        activities: [
            { action: 'تم إنجاز مهمة "تصميم قاعدة البيانات"', user: 'أحمد محمد', time: 'منذ ساعتين', icon: 'check-circle' },
            { action: 'انضم محمد أحمد إلى المشروع', user: 'مدير المشروع', time: 'منذ يوم واحد', icon: 'user-plus' },
            { action: 'تم رفع ملف "كود المصدر.zip"', user: 'فاطمة علي', time: 'منذ يومين', icon: 'upload' }
        ]
    },
    '2': {
        title: 'تطبيق الموبايل التعليمي',
        description: 'تطوير تطبيق تعليمي تفاعلي للطلاب مع واجهة مستخدم حديثة. يتضمن التطبيق دروس تفاعلية، اختبارات، تتبع التقدم، وميزات التواصل بين الطلاب والمعلمين.',
        status: 'pending',
        progress: 45,
        startDate: '10 نوفمبر 2024',
        endDate: '20 ديسمبر 2024',
        members: '3 أعضاء',
        tasks: '8 من 15',
        tasksList: [
            { title: 'تصميم واجهة المستخدم', assignee: 'أحمد محمد', completed: true, date: 'تم الإنجاز في 15 نوفمبر' },
            { title: 'تطوير قاعدة البيانات', assignee: 'فاطمة علي', completed: false, date: 'ينتهي في 10 ديسمبر' },
            { title: 'برمجة الواجهة الأمامية', assignee: 'أحمد محمد', completed: false, date: 'ينتهي في 15 ديسمبر' }
        ],
        team: [
            { name: 'أحمد محمد', role: 'مطور الموبايل', status: 'online', avatar: 'https://via.placeholder.com/40' },
            { name: 'فاطمة علي', role: 'مطور الواجهة الخلفية', status: 'online', avatar: 'https://via.placeholder.com/40' },
            { name: 'محمد أحمد', role: 'مصمم واجهة المستخدم', status: 'offline', avatar: 'https://via.placeholder.com/40' }
        ],
        files: [
            { name: 'تصميم التطبيق.fig', type: 'design', date: 'تم رفعه في 10 نوفمبر' },
            { name: 'متطلبات المشروع.pdf', type: 'pdf', date: 'تم رفعه في 12 نوفمبر' }
        ],
        activities: [
            { action: 'تم إنجاز مهمة "تصميم واجهة المستخدم"', user: 'أحمد محمد', time: 'منذ 3 أيام', icon: 'check-circle' },
            { action: 'تم رفع ملف "تصميم التطبيق.fig"', user: 'محمد أحمد', time: 'منذ أسبوع', icon: 'upload' }
        ]
    },
    '3': {
        title: 'موقع التجارة الإلكترونية',
        description: 'تصميم وتطوير موقع تجارة إلكترونية متكامل مع نظام دفع آمن. يتضمن الموقع إدارة المنتجات، عربة التسوق، نظام الدفع، وإدارة الطلبات.',
        status: 'completed',
        progress: 100,
        startDate: '1 أكتوبر 2024',
        endDate: '10 ديسمبر 2024',
        members: '5 أعضاء',
        tasks: '20 من 20',
        tasksList: [
            { title: 'تصميم قاعدة البيانات', assignee: 'أحمد محمد', completed: true, date: 'تم الإنجاز في 5 أكتوبر' },
            { title: 'تطوير واجهة المستخدم', assignee: 'فاطمة علي', completed: true, date: 'تم الإنجاز في 20 أكتوبر' },
            { title: 'تطوير نظام الدفع', assignee: 'محمد أحمد', completed: true, date: 'تم الإنجاز في 5 نوفمبر' },
            { title: 'اختبار النظام', assignee: 'سارة محمد', completed: true, date: 'تم الإنجاز في 25 نوفمبر' }
        ],
        team: [
            { name: 'أحمد محمد', role: 'مطور الواجهة الأمامية', status: 'online', avatar: 'https://via.placeholder.com/40' },
            { name: 'فاطمة علي', role: 'مطور الواجهة الخلفية', status: 'online', avatar: 'https://via.placeholder.com/40' },
            { name: 'محمد أحمد', role: 'مطور نظام الدفع', status: 'online', avatar: 'https://via.placeholder.com/40' },
            { name: 'سارة محمد', role: 'مختبر البرمجيات', status: 'online', avatar: 'https://via.placeholder.com/40' },
            { name: 'علي أحمد', role: 'مدير المشروع', status: 'offline', avatar: 'https://via.placeholder.com/40' }
        ],
        files: [
            { name: 'مخطط المشروع.pdf', type: 'pdf', date: 'تم رفعه في 1 أكتوبر' },
            { name: 'كود المصدر.zip', type: 'code', date: 'تم رفعه في 10 ديسمبر' },
            { name: 'دليل المستخدم.pdf', type: 'pdf', date: 'تم رفعه في 8 ديسمبر' }
        ],
        activities: [
            { action: 'تم إنجاز المشروع بنجاح', user: 'مدير المشروع', time: 'منذ يوم واحد', icon: 'trophy' },
            { action: 'تم رفع كود المصدر النهائي', user: 'أحمد محمد', time: 'منذ يومين', icon: 'upload' }
        ]
    },
    '4': {
        title: 'نظام إدارة المستشفى',
        description: 'تطوير نظام شامل لإدارة المستشفى مع تتبع المرضى والمواعيد. يتضمن النظام إدارة المرضى، الأطباء، المواعيد، الصيدلية، والمختبرات.',
        status: 'active',
        progress: 30,
        startDate: '15 نوفمبر 2024',
        endDate: '25 ديسمبر 2024',
        members: '6 أعضاء',
        tasks: '6 من 20',
        tasksList: [
            { title: 'تحليل المتطلبات', assignee: 'أحمد محمد', completed: true, date: 'تم الإنجاز في 20 نوفمبر' },
            { title: 'تصميم قاعدة البيانات', assignee: 'فاطمة علي', completed: true, date: 'تم الإنجاز في 25 نوفمبر' },
            { title: 'تطوير واجهة المستخدم', assignee: 'محمد أحمد', completed: false, date: 'ينتهي في 15 ديسمبر' },
            { title: 'تطوير نظام المواعيد', assignee: 'سارة محمد', completed: false, date: 'ينتهي في 20 ديسمبر' }
        ],
        team: [
            { name: 'أحمد محمد', role: 'محلل النظم', status: 'online', avatar: 'https://via.placeholder.com/40' },
            { name: 'فاطمة علي', role: 'مطور قاعدة البيانات', status: 'online', avatar: 'https://via.placeholder.com/40' },
            { name: 'محمد أحمد', role: 'مطور الواجهة الأمامية', status: 'offline', avatar: 'https://via.placeholder.com/40' },
            { name: 'سارة محمد', role: 'مطور الواجهة الخلفية', status: 'online', avatar: 'https://via.placeholder.com/40' },
            { name: 'علي أحمد', role: 'مختبر البرمجيات', status: 'online', avatar: 'https://via.placeholder.com/40' },
            { name: 'نور محمد', role: 'مدير المشروع', status: 'offline', avatar: 'https://via.placeholder.com/40' }
        ],
        files: [
            { name: 'متطلبات النظام.pdf', type: 'pdf', date: 'تم رفعه في 15 نوفمبر' },
            { name: 'تصميم قاعدة البيانات.sql', type: 'sql', date: 'تم رفعه في 25 نوفمبر' }
        ],
        activities: [
            { action: 'تم إنجاز مهمة "تصميم قاعدة البيانات"', user: 'فاطمة علي', time: 'منذ يوم واحد', icon: 'check-circle' },
            { action: 'انضم علي أحمد إلى المشروع', user: 'مدير المشروع', time: 'منذ 3 أيام', icon: 'user-plus' }
        ]
    }
};

// Show Project Detail Modal
function showProjectDetail(projectId) {
    const project = projectData[projectId];
    if (!project) return;

    // Update modal content
    document.getElementById('projectDetailTitle').textContent = project.title;
    document.getElementById('projectDetailDescription').textContent = project.description;
    document.getElementById('projectDetailStatus').textContent = getStatusText(project.status);
    document.getElementById('projectDetailStatus').className = `project-detail-status ${project.status}`;
    document.getElementById('projectDetailProgress').style.width = `${project.progress}%`;
    document.getElementById('projectDetailProgressText').textContent = `${project.progress}% مكتمل`;
    document.getElementById('projectDetailStartDate').textContent = project.startDate;
    document.getElementById('projectDetailEndDate').textContent = project.endDate;
    document.getElementById('projectDetailMembers').textContent = project.members;
    document.getElementById('projectDetailTasks').textContent = project.tasks;

    // Update tasks tab
    updateTasksTab(project.tasksList);
    
    // Update team tab
    updateTeamTab(project.team);
    
    // Update files tab
    updateFilesTab(project.files);
    
    // Update activity tab
    updateActivityTab(project.activities);

    // Show modal
    const modal = document.getElementById('projectDetailModal');
    modal.classList.add('active');
}

// Update Tasks Tab
function updateTasksTab(tasks) {
    const tasksContainer = document.querySelector('#tasks-tab .tasks-list');
    tasksContainer.innerHTML = '';

    tasks.forEach(task => {
        const taskElement = document.createElement('div');
        taskElement.className = `task-item ${task.completed ? 'completed' : ''}`;
        taskElement.innerHTML = `
            <div class="task-checkbox">
                <input type="checkbox" ${task.completed ? 'checked' : ''}>
                <label>${task.title}</label>
            </div>
            <div class="task-meta">
                <span class="task-assignee">${task.assignee}</span>
                <span class="task-date">${task.date}</span>
            </div>
        `;
        tasksContainer.appendChild(taskElement);
    });
}

// Update Team Tab
function updateTeamTab(team) {
    const teamContainer = document.querySelector('#team-tab .team-members');
    teamContainer.innerHTML = '';

    team.forEach(member => {
        const memberElement = document.createElement('div');
        memberElement.className = 'team-member';
        memberElement.innerHTML = `
            <img src="${member.avatar}" alt="${member.name}">
            <div class="member-info">
                <h4>${member.name}</h4>
                <p>${member.role}</p>
            </div>
            <div class="member-status ${member.status}"></div>
        `;
        teamContainer.appendChild(memberElement);
    });
}

// Update Files Tab
function updateFilesTab(files) {
    const filesContainer = document.querySelector('#files-tab .files-list');
    filesContainer.innerHTML = '';

    files.forEach(file => {
        const fileElement = document.createElement('div');
        fileElement.className = 'file-item';
        fileElement.innerHTML = `
            <i class="fas fa-${getFileIcon(file.type)}"></i>
            <div class="file-info">
                <h4>${file.name}</h4>
                <p>${file.date}</p>
            </div>
            <button class="btn-icon">
                <i class="fas fa-download"></i>
            </button>
        `;
        filesContainer.appendChild(fileElement);
    });
}

// Update Activity Tab
function updateActivityTab(activities) {
    const activityContainer = document.querySelector('#activity-tab .activity-list');
    activityContainer.innerHTML = '';

    activities.forEach(activity => {
        const activityElement = document.createElement('div');
        activityElement.className = 'activity-item';
        activityElement.innerHTML = `
            <div class="activity-icon">
                <i class="fas fa-${activity.icon}"></i>
            </div>
            <div class="activity-content">
                <h4>${activity.action}</h4>
                <p>${activity.user}</p>
            </div>
            <div class="activity-time">${activity.time}</div>
        `;
        activityContainer.appendChild(activityElement);
    });
}

// Helper Functions
function getStatusText(status) {
    const statusMap = {
            'active': 'نشط',
            'pending': 'قيد الانتظار',
            'completed': 'مكتمل'
        };
    return statusMap[status] || status;
}

function getFileIcon(type) {
    const iconMap = {
        'pdf': 'file-pdf',
        'doc': 'file-word',
        'code': 'file-code',
        'sql': 'database',
        'design': 'palette'
    };
    return iconMap[type] || 'file-alt';
}

// Setup Project Detail Modal
function setupProjectDetailModal() {
    const modal = document.getElementById('projectDetailModal');
    const closeBtn = document.getElementById('closeProjectDetailModal');

    closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
}

// Setup Tab Navigation
function setupTabNavigation() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');
            
            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            button.classList.add('active');
            document.getElementById(`${targetTab}-tab`).classList.add('active');
        });
    });
}

// Setup Add Project Modal
function setupAddProjectModal() {
    const addBtn = document.getElementById('addProjectBtn');
    const modal = document.getElementById('addProjectModal');
    const closeBtn = document.getElementById('closeModal');
    const cancelBtn = document.getElementById('cancelAdd');
    const form = document.getElementById('addProjectForm');

    addBtn.addEventListener('click', () => {
        modal.classList.add('active');
    });

    closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
    });

    cancelBtn.addEventListener('click', () => {
        modal.classList.remove('active');
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(form);
        const projectData = {
            name: formData.get('projectName'),
            description: formData.get('projectDescription'),
            startDate: formData.get('projectStartDate'),
            endDate: formData.get('projectEndDate'),
            status: formData.get('projectStatus')
        };

        // In a real app, you would send this data to the server
        console.log('New project data:', projectData);
        
        // Show success message
        showNotification('تم إضافة المشروع بنجاح', 'success');
        
        // Close modal and reset form
        modal.classList.remove('active');
        form.reset();
    });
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

// Project Menu Dropdown
function setupProjectMenus() {
    const menuToggles = document.querySelectorAll('.project-menu-toggle');
    
    menuToggles.forEach(toggle => {
        toggle.addEventListener('click', function(e) {
            e.stopPropagation();
            const projectId = this.getAttribute('data-project-id');
            const dropdown = document.querySelector(`.project-dropdown[data-project-id="${projectId}"]`);
            
            // Close all other dropdowns
            document.querySelectorAll('.project-dropdown').forEach(dd => {
                if (dd !== dropdown) {
                    dd.classList.remove('active');
                }
            });
            
            // Toggle current dropdown
            dropdown.classList.toggle('active');
        });
    });
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.project-menu')) {
            document.querySelectorAll('.project-dropdown').forEach(dd => {
                dd.classList.remove('active');
            });
        }
    });
}

// View Project Buttons
function setupViewProjectButtons() {
    const viewButtons = document.querySelectorAll('.view-project-btn');
    
    viewButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            const projectId = this.getAttribute('data-project-id');
            showProjectDetail(projectId);
        });
    });
}

// Edit Project Modal
function setupEditProjectModal() {
    const editButtons = document.querySelectorAll('.edit-project');
    const editModal = document.getElementById('editProjectModal');
    const closeEditModal = document.getElementById('closeEditModal');
    const cancelEdit = document.getElementById('cancelEdit');
    const editForm = document.getElementById('editProjectForm');
    
    editButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            const projectId = this.getAttribute('data-project-id');
            openEditModal(projectId);
        });
    });
    
    // Close modal
    function closeModal() {
        editModal.classList.remove('active');
    }
    
    if (closeEditModal) {
        closeEditModal.addEventListener('click', closeModal);
    }
    
    if (cancelEdit) {
        cancelEdit.addEventListener('click', closeModal);
    }
    
    // Close modal when clicking outside
    editModal.addEventListener('click', function(e) {
        if (e.target === editModal) {
            closeModal();
        }
    });
    
    // Handle form submission
    if (editForm) {
        editForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const projectId = document.getElementById('editProjectId').value;
            const projectName = document.getElementById('editProjectName').value;
            const projectDescription = document.getElementById('editProjectDescription').value;
            const projectStartDate = document.getElementById('editProjectStartDate').value;
            const projectEndDate = document.getElementById('editProjectEndDate').value;
            const projectStatus = document.getElementById('editProjectStatus').value;
            
            // Update project data (in a real app, this would be an API call)
            if (projectData[projectId]) {
                projectData[projectId].title = projectName;
                projectData[projectId].description = projectDescription;
                projectData[projectId].status = projectStatus;
                // Update dates if provided
                if (projectStartDate) projectData[projectId].startDate = projectStartDate;
                if (projectEndDate) projectData[projectId].endDate = projectEndDate;
                
                // Update the UI
                updateProjectCard(projectId);
                showNotification('تم تحديث المشروع بنجاح', 'success');
                closeModal();
            }
        });
    }
}

// Delete Project Modal
function setupDeleteProjectModal() {
    const deleteButtons = document.querySelectorAll('.delete-project');
    const deleteModal = document.getElementById('deleteConfirmModal');
    const closeDeleteModal = document.getElementById('closeDeleteModal');
    const cancelDelete = document.getElementById('cancelDelete');
    const confirmDelete = document.getElementById('confirmDelete');
    
    deleteButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            const projectId = this.getAttribute('data-project-id');
            openDeleteModal(projectId);
        });
    });
    
    // Close modal
    function closeModal() {
        deleteModal.classList.remove('active');
    }
    
    if (closeDeleteModal) {
        closeDeleteModal.addEventListener('click', closeModal);
    }
    
    if (cancelDelete) {
        cancelDelete.addEventListener('click', closeModal);
    }
    
    // Close modal when clicking outside
    deleteModal.addEventListener('click', function(e) {
        if (e.target === deleteModal) {
            closeModal();
        }
    });
    
    // Handle delete confirmation
    if (confirmDelete) {
        confirmDelete.addEventListener('click', function() {
            const projectId = this.getAttribute('data-project-id');
            deleteProject(projectId);
            closeModal();
        });
    }
}

// Open Edit Modal
function openEditModal(projectId) {
    const project = projectData[projectId];
    if (!project) return;
    
    // Close any open dropdowns
    document.querySelectorAll('.project-dropdown').forEach(dd => {
        dd.classList.remove('active');
    });
    
    // Populate form
    document.getElementById('editProjectId').value = projectId;
    document.getElementById('editProjectName').value = project.title;
    document.getElementById('editProjectDescription').value = project.description;
    document.getElementById('editProjectStatus').value = project.status;
    
    // Show modal
    document.getElementById('editProjectModal').classList.add('active');
}

// Open Delete Modal
function openDeleteModal(projectId) {
    const project = projectData[projectId];
    if (!project) return;
    
    // Close any open dropdowns
    document.querySelectorAll('.project-dropdown').forEach(dd => {
        dd.classList.remove('active');
    });
    
    // Set project name for confirmation
    document.getElementById('deleteProjectName').textContent = project.title;
    
    // Set project ID for delete button
    document.getElementById('confirmDelete').setAttribute('data-project-id', projectId);
    
    // Show modal
    document.getElementById('deleteConfirmModal').classList.add('active');
}

// Delete Project
function deleteProject(projectId) {
    // Remove from data (in a real app, this would be an API call)
    delete projectData[projectId];
    
    // Remove from UI
    const projectCard = document.querySelector(`.project-card[data-project-id="${projectId}"]`);
    if (projectCard) {
        projectCard.remove();
    }
    
    showNotification('تم حذف المشروع بنجاح', 'success');
}

// Update Project Card
function updateProjectCard(projectId) {
    const project = projectData[projectId];
    if (!project) return;
    
    const projectCard = document.querySelector(`.project-card[data-project-id="${projectId}"]`);
    if (!projectCard) return;
    
    // Update title
    const titleElement = projectCard.querySelector('h3');
    if (titleElement) {
        titleElement.textContent = project.title;
    }
    
    // Update description
    const descriptionElement = projectCard.querySelector('p');
    if (descriptionElement) {
        descriptionElement.textContent = project.description;
    }
    
    // Update status
    const statusElement = projectCard.querySelector('.project-status');
    if (statusElement) {
        statusElement.textContent = getStatusText(project.status);
        statusElement.className = `project-status ${project.status}`;
    }
    
    // Update progress
    const progressElement = projectCard.querySelector('.progress');
    const progressTextElement = projectCard.querySelector('.progress-text');
    if (progressElement && progressTextElement) {
        progressElement.style.width = `${project.progress}%`;
        progressTextElement.textContent = `${project.progress}% مكتمل`;
    }
}
