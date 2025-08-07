// Calendar Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initializeSidebar();
    
    // Modal elements
    const addEventBtn = document.getElementById('addEventBtn');
    const addEventModal = document.getElementById('addEventModal');
    const closeModal = document.getElementById('closeModal');
    const cancelEvent = document.getElementById('cancelEvent');
    const addEventForm = document.getElementById('addEventForm');

    // Calendar elements
    const calendarGrid = document.getElementById('calendarGrid');
    const currentMonthElement = document.getElementById('currentMonth');
    const prevMonthBtn = document.getElementById('prevMonth');
    const nextMonthBtn = document.getElementById('nextMonth');

    // Current date
    let currentDate = new Date();
    let currentMonth = currentDate.getMonth();
    let currentYear = currentDate.getFullYear();

    // Initialize calendar
    function initCalendar() {
        updateCalendarHeader();
        generateCalendar();
    }

    // Update calendar header
    function updateCalendarHeader() {
        const monthNames = [
            'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
            'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
        ];
        currentMonthElement.textContent = `${monthNames[currentMonth]} ${currentYear}`;
    }

    // Generate calendar grid
    function generateCalendar() {
        if (!calendarGrid) return;

        calendarGrid.innerHTML = '';

        const firstDay = new Date(currentYear, currentMonth, 1);
        const lastDay = new Date(currentYear, currentMonth + 1, 0);
        const startDate = new Date(firstDay);
        startDate.setDate(startDate.getDate() - firstDay.getDay());

        const endDate = new Date(lastDay);
        endDate.setDate(endDate.getDate() + (6 - lastDay.getDay()));

        const currentDateObj = new Date();

        while (startDate <= endDate) {
            const dayElement = document.createElement('div');
            dayElement.className = 'calendar-day';

            const dayNumber = startDate.getDate();
            const isCurrentMonth = startDate.getMonth() === currentMonth;
            const isToday = startDate.toDateString() === currentDateObj.toDateString();

            if (!isCurrentMonth) {
                dayElement.classList.add('other-month');
            }

            if (isToday) {
                dayElement.classList.add('today');
            }

            dayElement.innerHTML = `
                <span class="day-number">${dayNumber}</span>
                <div class="day-events"></div>
            `;

            // Add click event to open add event modal
            dayElement.addEventListener('click', function() {
                const clickedDate = new Date(startDate);
                openAddEventModal(clickedDate);
            });

            calendarGrid.appendChild(dayElement);
            startDate.setDate(startDate.getDate() + 1);
        }
    }

    // Open add event modal with selected date
    function openAddEventModal(selectedDate) {
        if (addEventModal) {
            addEventModal.classList.add('active');
            document.body.style.overflow = 'hidden';
            
            // Set the selected date in the form
            const eventDateInput = document.getElementById('eventDate');
            if (eventDateInput) {
                const formattedDate = selectedDate.toISOString().split('T')[0];
                eventDateInput.value = formattedDate;
            }
        }
    }

    // Close modal functions
    function closeModalFunc() {
        if (addEventModal) {
            addEventModal.classList.remove('active');
            document.body.style.overflow = 'auto';
            if (addEventForm) {
                addEventForm.reset();
            }
        }
    }

    // Event listeners
    if (addEventBtn) {
        addEventBtn.addEventListener('click', function() {
            openAddEventModal(new Date());
        });
    }

    if (closeModal) {
        closeModal.addEventListener('click', closeModalFunc);
    }

    if (cancelEvent) {
        cancelEvent.addEventListener('click', closeModalFunc);
    }

    // Close modal when clicking outside
    if (addEventModal) {
        addEventModal.addEventListener('click', function(e) {
            if (e.target === addEventModal) {
                closeModalFunc();
            }
        });
    }

    // Navigation buttons
    if (prevMonthBtn) {
        prevMonthBtn.addEventListener('click', function() {
            currentMonth--;
            if (currentMonth < 0) {
                currentMonth = 11;
                currentYear--;
            }
            initCalendar();
        });
    }

    if (nextMonthBtn) {
        nextMonthBtn.addEventListener('click', function() {
            currentMonth++;
            if (currentMonth > 11) {
                currentMonth = 0;
                currentYear++;
            }
            initCalendar();
        });
    }

    // Handle form submission
    if (addEventForm) {
        addEventForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(addEventForm);
            const eventTitle = formData.get('eventTitle');
            const eventDescription = formData.get('eventDescription');
            const eventDate = formData.get('eventDate');
            const eventTime = formData.get('eventTime');
            const eventType = formData.get('eventType');
            const eventProject = formData.get('eventProject');

            // Create new event
            createEvent(eventTitle, eventDescription, eventDate, eventTime, eventType, eventProject);
            
            // Close modal
            closeModalFunc();
            
            // Show success notification
            showNotification('تم إضافة الحدث بنجاح!', 'success');
        });
    }

    // Create new event
    function createEvent(title, description, date, time, type, project) {
        const eventsList = document.querySelector('.events-list');
        
        const newEventItem = document.createElement('div');
        newEventItem.className = 'event-item';
        
        const eventDate = new Date(date);
        const day = eventDate.getDate();
        const month = eventDate.toLocaleDateString('ar-SA', { month: 'long' });

        const typeText = {
            'task': 'مهمة',
            'meeting': 'اجتماع',
            'deadline': 'موعد نهائي',
            'reminder': 'تذكير'
        };

        const projectText = {
            'library': 'نظام إدارة المكتبة',
            'mobile': 'تطبيق الموبايل التعليمي',
            'ecommerce': 'موقع التجارة الإلكترونية'
        };

        newEventItem.innerHTML = `
            <div class="event-date">
                <span class="day">${day}</span>
                <span class="month">${month}</span>
            </div>
            <div class="event-content">
                <h4>${title}</h4>
                <p>${description || 'لا يوجد وصف'}</p>
                <div class="event-meta">
                    <span class="event-type ${type}">${typeText[type]}</span>
                    <span class="event-time">${time}</span>
                </div>
            </div>
        `;

        // Add to events list
        if (eventsList) {
            eventsList.appendChild(newEventItem);
        }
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

    // Initialize calendar on page load
    initCalendar();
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
