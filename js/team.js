// Team Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initializeSidebar();
    
    // Modal elements
    const addMemberBtn = document.getElementById('addMemberBtn');
    const addMemberModal = document.getElementById('addMemberModal');
    const closeModal = document.getElementById('closeModal');
    const cancelMember = document.getElementById('cancelMember');
    const addMemberForm = document.getElementById('addMemberForm');

    // Open modal functions
    function openModal() {
        addMemberModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModalFunc() {
        addMemberModal.classList.remove('active');
        document.body.style.overflow = 'auto';
        addMemberForm.reset();
    }

    // Event listeners
    if (addMemberBtn) {
        addMemberBtn.addEventListener('click', openModal);
    }

    if (closeModal) {
        closeModal.addEventListener('click', closeModalFunc);
    }

    if (cancelMember) {
        cancelMember.addEventListener('click', closeModalFunc);
    }

    // Close modal when clicking outside
    if (addMemberModal) {
        addMemberModal.addEventListener('click', function(e) {
            if (e.target === addMemberModal) {
                closeModalFunc();
            }
        });
    }

    // Handle form submission
    if (addMemberForm) {
        addMemberForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(addMemberForm);
            const memberName = formData.get('memberName');
            const memberEmail = formData.get('memberEmail');
            const memberRole = formData.get('memberRole');
            const memberPosition = formData.get('memberPosition');
            const memberSkills = formData.get('memberSkills');

            // Create new team member
            createTeamMember(memberName, memberEmail, memberRole, memberPosition, memberSkills);
            
            // Close modal
            closeModalFunc();
            
            // Show success notification
            showNotification('تم إضافة العضو بنجاح!', 'success');
        });
    }

    // Create new team member
    function createTeamMember(name, email, role, position, skills) {
        const teamGrid = document.querySelector('.team-grid');
        
        const newMemberCard = document.createElement('div');
        newMemberCard.className = 'team-member';
        
        const roleText = {
            'leader': 'قائد الفريق',
            'developer': 'مطور',
            'designer': 'مصمم',
            'tester': 'مختبر',
            'supervisor': 'مشرف أكاديمي'
        };

        const roleClass = {
            'leader': 'leader',
            'developer': 'developer',
            'designer': 'designer',
            'tester': 'tester',
            'supervisor': 'supervisor'
        };

        // Create skills tags
        const skillsArray = skills.split(',').map(skill => skill.trim()).filter(skill => skill);
        const skillsHTML = skillsArray.map(skill => `<span class="skill-tag">${skill}</span>`).join('');

        newMemberCard.innerHTML = `
            <div class="member-avatar">
                <img src="https://via.placeholder.com/120" alt="${name}">
                <div class="member-status online"></div>
            </div>
            <div class="member-info">
                <h3>${name}</h3>
                <span class="member-role ${roleClass[role]}">${roleText[role]}</span>
                <p>${position}</p>
                <div class="member-skills">
                    ${skillsHTML}
                </div>
            </div>
            <div class="member-actions">
                <button class="action-btn" title="عرض الملف الشخصي">
                    <i class="fas fa-user"></i>
                </button>
                <button class="action-btn" title="إرسال رسالة">
                    <i class="fas fa-envelope"></i>
                </button>
                <button class="action-btn" title="تعديل">
                    <i class="fas fa-edit"></i>
                </button>
            </div>
        `;

        // Add to team grid
        teamGrid.appendChild(newMemberCard);

        // Update team stats
        updateTeamStats();
    }

    // Update team statistics
    function updateTeamStats() {
        const totalMembers = document.querySelectorAll('.team-member').length;
        const leaderCount = document.querySelectorAll('.member-role.leader').length;
        const developerCount = document.querySelectorAll('.member-role.developer').length;
        const designerCount = document.querySelectorAll('.member-role.designer').length;
        const testerCount = document.querySelectorAll('.member-role.tester').length;
        const supervisorCount = document.querySelectorAll('.member-role.supervisor').length;

        // Update stats cards
        const statsCards = document.querySelectorAll('.stat-card h3');
        if (statsCards.length >= 4) {
            statsCards[0].textContent = totalMembers; // Total members
            statsCards[1].textContent = leaderCount; // Team leaders
            statsCards[2].textContent = totalMembers - supervisorCount; // Students (excluding supervisors)
            statsCards[3].textContent = supervisorCount; // Academic supervisors
        }
    }

    // Member action buttons functionality
    document.addEventListener('click', function(e) {
        if (e.target.closest('.action-btn')) {
            const actionBtn = e.target.closest('.action-btn');
            const action = actionBtn.getAttribute('title');
            const memberCard = actionBtn.closest('.team-member');
            const memberName = memberCard.querySelector('h3').textContent;

            switch (action) {
                case 'عرض الملف الشخصي':
                    showNotification(`عرض ملف ${memberName} الشخصي`, 'info');
                    break;
                case 'إرسال رسالة':
                    showNotification(`إرسال رسالة إلى ${memberName}`, 'info');
                    break;
                case 'تعديل':
                    showNotification(`تعديل معلومات ${memberName}`, 'info');
                    break;
            }
        }
    });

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

    // Initialize team stats on page load
    updateTeamStats();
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
