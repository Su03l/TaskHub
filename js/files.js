// Files Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initializeSidebar();
    
    // Modal elements
    const uploadFileBtn = document.getElementById('uploadFileBtn');
    const uploadFileModal = document.getElementById('uploadFileModal');
    const closeModal = document.getElementById('closeModal');
    const cancelUpload = document.getElementById('cancelUpload');
    const uploadFileForm = document.getElementById('uploadFileForm');
    const fileInput = document.getElementById('fileInput');
    const selectFilesBtn = document.getElementById('selectFiles');
    const selectedFilesDiv = document.getElementById('selectedFiles');

    // Filter elements
    const filterBtns = document.querySelectorAll('.filter-btn');
    const fileItems = document.querySelectorAll('.file-item');

    // Open modal functions
    function openModal() {
        uploadFileModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModalFunc() {
        uploadFileModal.classList.remove('active');
        document.body.style.overflow = 'auto';
        uploadFileForm.reset();
        selectedFilesDiv.innerHTML = '';
    }

    // Event listeners
    if (uploadFileBtn) {
        uploadFileBtn.addEventListener('click', openModal);
    }

    if (closeModal) {
        closeModal.addEventListener('click', closeModalFunc);
    }

    if (cancelUpload) {
        cancelUpload.addEventListener('click', closeModalFunc);
    }

    // Close modal when clicking outside
    if (uploadFileModal) {
        uploadFileModal.addEventListener('click', function(e) {
            if (e.target === uploadFileModal) {
                closeModalFunc();
            }
        });
    }

    // File selection
    if (selectFilesBtn) {
        selectFilesBtn.addEventListener('click', function() {
            fileInput.click();
        });
    }

    if (fileInput) {
        fileInput.addEventListener('change', function(e) {
            const files = Array.from(e.target.files);
            displaySelectedFiles(files);
        });
    }

    // Display selected files
    function displaySelectedFiles(files) {
        selectedFilesDiv.innerHTML = '';
        
        files.forEach((file, index) => {
            const fileItem = document.createElement('div');
            fileItem.className = 'selected-file-item';
            
            const fileSize = formatFileSize(file.size);
            const fileType = getFileType(file.name);
            
            fileItem.innerHTML = `
                <div class="file-info">
                    <i class="fas ${getFileIcon(fileType)}"></i>
                    <div class="file-details">
                        <span class="file-name">${file.name}</span>
                        <span class="file-size">${fileSize}</span>
                    </div>
                </div>
                <button type="button" class="remove-file" data-index="${index}">
                    <i class="fas fa-times"></i>
                </button>
            `;
            
            selectedFilesDiv.appendChild(fileItem);
        });

        // Add remove file functionality
        const removeButtons = selectedFilesDiv.querySelectorAll('.remove-file');
        removeButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                const index = parseInt(this.getAttribute('data-index'));
                removeFile(index);
            });
        });
    }

    // Remove file from selection
    function removeFile(index) {
        const dt = new DataTransfer();
        const files = Array.from(fileInput.files);
        
        files.forEach((file, i) => {
            if (i !== index) {
                dt.items.add(file);
            }
        });
        
        fileInput.files = dt.files;
        displaySelectedFiles(Array.from(fileInput.files));
    }

    // Handle form submission
    if (uploadFileForm) {
        uploadFileForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(uploadFileForm);
            const files = fileInput.files;
            const project = formData.get('fileProject');
            const description = formData.get('fileDescription');

            if (files.length === 0) {
                showNotification('يرجى اختيار ملف واحد على الأقل', 'error');
                return;
            }

            // Create new file items
            Array.from(files).forEach(file => {
                createFileItem(file, project, description);
            });
            
            // Close modal
            closeModalFunc();
            
            // Show success notification
            showNotification(`تم رفع ${files.length} ملف بنجاح!`, 'success');
        });
    }

    // Filter functionality
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Filter files
            fileItems.forEach(item => {
                const type = item.getAttribute('data-type');
                if (filter === 'all' || type === filter) {
                    item.style.display = 'flex';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // Create new file item
    function createFileItem(file, project, description) {
        const filesGrid = document.querySelector('.files-grid');
        
        const newFileItem = document.createElement('div');
        newFileItem.className = 'file-item';
        
        const fileType = getFileType(file.name);
        const fileSize = formatFileSize(file.size);
        const uploadDate = new Date().toLocaleDateString('ar-SA', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        newFileItem.setAttribute('data-type', fileType);

        newFileItem.innerHTML = `
            <div class="file-icon">
                <i class="fas ${getFileIcon(fileType)}"></i>
            </div>
            <div class="file-info">
                <h3>${file.name}</h3>
                <p>${getFileTypeText(fileType)}</p>
                <div class="file-meta">
                    <span class="file-size">${fileSize}</span>
                    <span class="file-date">منذ لحظات</span>
                </div>
            </div>
            <div class="file-actions">
                <button class="action-btn" title="تحميل">
                    <i class="fas fa-download"></i>
                </button>
                <button class="action-btn" title="مشاركة">
                    <i class="fas fa-share"></i>
                </button>
                <button class="action-btn" title="حذف">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;

        // Add to files grid
        filesGrid.appendChild(newFileItem);

        // Update file stats
        updateFileStats();
    }

    // Get file type
    function getFileType(filename) {
        const extension = filename.split('.').pop().toLowerCase();
        
        if (['pdf', 'doc', 'docx', 'txt'].includes(extension)) {
            return 'documents';
        } else if (['jpg', 'jpeg', 'png', 'gif', 'svg'].includes(extension)) {
            return 'images';
        } else if (['html', 'css', 'js', 'php', 'py', 'java', 'cpp', 'c'].includes(extension)) {
            return 'code';
        } else {
            return 'other';
        }
    }

    // Get file type text
    function getFileTypeText(type) {
        const typeTexts = {
            'documents': 'مستند',
            'images': 'صورة',
            'code': 'ملف برمجي',
            'other': 'ملف آخر'
        };
        return typeTexts[type] || 'ملف';
    }

    // Get file icon
    function getFileIcon(type) {
        const icons = {
            'documents': 'fa-file-alt',
            'images': 'fa-file-image',
            'code': 'fa-file-code',
            'other': 'fa-file'
        };
        return icons[type] || 'fa-file';
    }

    // Format file size
    function formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    // Update file statistics
    function updateFileStats() {
        const totalFiles = document.querySelectorAll('.file-item').length;
        const totalSize = calculateTotalSize();
        
        // Update stats cards
        const statsCards = document.querySelectorAll('.stat-card h3');
        if (statsCards.length >= 4) {
            statsCards[0].textContent = totalFiles; // Total files
            statsCards[2].textContent = totalSize; // Total size
        }
    }

    // Calculate total file size
    function calculateTotalSize() {
        // This is a simplified calculation
        // In a real application, you'd get the actual file sizes from the server
        const fileItems = document.querySelectorAll('.file-item');
        let totalBytes = 0;
        
        fileItems.forEach(item => {
            const sizeText = item.querySelector('.file-size').textContent;
            const size = parseFloat(sizeText);
            const unit = sizeText.split(' ')[1];
            
            switch (unit) {
                case 'KB':
                    totalBytes += size * 1024;
                    break;
                case 'MB':
                    totalBytes += size * 1024 * 1024;
                    break;
                case 'GB':
                    totalBytes += size * 1024 * 1024 * 1024;
                    break;
                default:
                    totalBytes += size;
            }
        });
        
        return formatFileSize(totalBytes);
    }

    // File action buttons functionality
    document.addEventListener('click', function(e) {
        if (e.target.closest('.action-btn')) {
            const actionBtn = e.target.closest('.action-btn');
            const action = actionBtn.getAttribute('title');
            const fileItem = actionBtn.closest('.file-item');
            const fileName = fileItem.querySelector('h3').textContent;

            switch (action) {
                case 'تحميل':
                    showNotification(`تحميل ${fileName}`, 'info');
                    break;
                case 'مشاركة':
                    showNotification(`مشاركة ${fileName}`, 'info');
                    break;
                case 'حذف':
                    if (confirm(`هل أنت متأكد من حذف ${fileName}؟`)) {
                        fileItem.remove();
                        updateFileStats();
                        showNotification(`تم حذف ${fileName}`, 'success');
                    }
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

    // Initialize file stats on page load
    updateFileStats();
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
