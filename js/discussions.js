// Discussions Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initializeDiscussions();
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

function initializeDiscussions() {
    setupDiscussionItems();
    setupFilters();
    setupSearch();
    setupNewDiscussionModal();
    setupChatModal();
    setupFileUpload();
}

// Discussion Items Click Handler
function setupDiscussionItems() {
    const discussionItems = document.querySelectorAll('.discussion-item');

    discussionItems.forEach(item => {
        item.addEventListener('click', function(e) {
            // Don't trigger if clicking on action buttons
            if (e.target.closest('.discussion-actions')) {
                return;
            }
            
            const discussionId = this.getAttribute('data-discussion-id');
            openDiscussionChat(discussionId);
        });
    });
}

// Discussion Data (in a real app, this would come from an API)
const discussionData = {
    '1': {
        title: 'تحديثات نظام إدارة المكتبة',
        category: 'project',
        categoryText: 'مشروع',
        messages: [
            {
                id: 1,
                author: 'أحمد محمد',
                avatar: 'https://via.placeholder.com/40',
                text: 'مرحباً بالجميع، أود مشاركة التحديثات الأخيرة في مشروع نظام إدارة المكتبة. لقد انتهينا من تطوير واجهة المستخدم الأساسية ونحتاج إلى مراجعة التصميم قبل المتابعة.',
                time: 'منذ ساعتين',
                type: 'sent',
                attachments: []
            },
            {
                id: 2,
                author: 'فاطمة علي',
                avatar: 'https://via.placeholder.com/40',
                text: 'ممتاز! أستطيع مراجعة التصميم غداً. هل يمكنك مشاركة الملفات المحدثة؟',
                time: 'منذ ساعة واحدة',
                type: 'received',
                attachments: []
            },
            {
                id: 3,
                author: 'أحمد محمد',
                avatar: 'https://via.placeholder.com/40',
                text: 'بالطبع، سأقوم برفع الملفات الآن.',
                time: 'منذ 30 دقيقة',
                type: 'sent',
                attachments: [
                    {
                        name: 'تصميم_واجهة_المستخدم.fig',
                        type: 'design',
                        size: '2.5 MB'
                    },
                    {
                        name: 'مخطط_التصميم.pdf',
                        type: 'pdf',
                        size: '1.2 MB'
                    }
                ]
            },
            {
                id: 4,
                author: 'محمد أحمد',
                avatar: 'https://via.placeholder.com/40',
                text: 'التصميم يبدو رائعاً! لدي بعض الملاحظات البسيطة. هل يمكننا مناقشتها في اجتماع غداً؟',
                time: 'منذ 15 دقيقة',
                type: 'received',
                attachments: []
            }
        ]
    },
    '2': {
        title: 'مشكلة في قاعدة البيانات',
        category: 'task',
        categoryText: 'مهمة',
        messages: [
            {
                id: 1,
                author: 'سارة أحمد',
                avatar: 'https://via.placeholder.com/40',
                text: 'واجهت مشكلة في قاعدة البيانات أثناء تطوير نظام إدارة المكتبة. يبدو أن هناك مشكلة في العلاقات بين الجداول.',
                time: 'منذ 4 ساعات',
                type: 'sent',
                attachments: []
            },
            {
                id: 2,
                author: 'أحمد محمد',
                avatar: 'https://via.placeholder.com/40',
                text: 'هل يمكنك مشاركة رسالة الخطأ بالضبط؟',
                time: 'منذ 3 ساعات',
                type: 'received',
                attachments: []
            },
            {
                id: 3,
                author: 'سارة أحمد',
                avatar: 'https://via.placeholder.com/40',
                text: 'نعم، هذا هو الخطأ الذي يظهر:',
                time: 'منذ 3 ساعات',
                type: 'sent',
                attachments: [
                    {
                        name: 'خطأ_قاعدة_البيانات.txt',
                        type: 'txt',
                        size: '15 KB'
                    }
                ]
            },
            {
                id: 4,
                author: 'فاطمة علي',
                avatar: 'https://via.placeholder.com/40',
                text: 'أعتقد أن المشكلة في العلاقة بين جدول الكتب وجدول المؤلفين. يجب إضافة مفتاح خارجي.',
                time: 'منذ ساعتين',
                type: 'received',
                attachments: []
            }
        ]
    },
    '3': {
        title: 'موعد تسليم المشاريع النهائية',
        category: 'announcement',
        categoryText: 'إعلان',
        messages: [
            {
                id: 1,
                author: 'د. فاطمة حسن',
                avatar: 'https://via.placeholder.com/40',
                text: 'تذكير مهم: الموعد النهائي لتسليم المشاريع النهائية هو 25 ديسمبر 2024. يرجى التأكد من إكمال جميع المتطلبات.',
                time: 'منذ يوم',
                type: 'received',
                attachments: []
            },
            {
                id: 2,
                author: 'أحمد محمد',
                avatar: 'https://via.placeholder.com/40',
                text: 'شكراً على التذكير. هل يمكننا تسليم المشروع مبكراً؟',
                time: 'منذ 12 ساعة',
                type: 'sent',
                attachments: []
            },
            {
                id: 3,
                author: 'د. فاطمة حسن',
                avatar: 'https://via.placeholder.com/40',
                text: 'بالطبع! يمكنكم تسليم المشروع في أي وقت قبل الموعد النهائي.',
                time: 'منذ 10 ساعات',
                type: 'received',
                attachments: []
            }
        ]
    }
};

// Open Discussion Chat
function openDiscussionChat(discussionId) {
    const discussion = discussionData[discussionId];
    if (!discussion) return;

    // Update chat header
    document.getElementById('chatDiscussionTitle').textContent = discussion.title;
    document.getElementById('chatDiscussionCategory').textContent = discussion.categoryText;
    document.getElementById('chatDiscussionCategory').className = `discussion-category ${discussion.category}`;

    // Load messages
    loadChatMessages(discussion.messages);

    // Show chat modal
    const modal = document.getElementById('discussionChatModal');
    modal.classList.add('active');

    // Store current discussion ID for sending messages
    modal.setAttribute('data-current-discussion', discussionId);
}

// Load Chat Messages
function loadChatMessages(messages) {
    const messagesContainer = document.getElementById('chatMessages');
    messagesContainer.innerHTML = '';

    messages.forEach(message => {
        const messageElement = createMessageElement(message);
        messagesContainer.appendChild(messageElement);
    });

    // Scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Create Message Element
function createMessageElement(message) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${message.type}`;
    
    let attachmentsHtml = '';
    if (message.attachments && message.attachments.length > 0) {
        attachmentsHtml = `
            <div class="message-attachments">
                ${message.attachments.map(attachment => `
                    <a href="#" class="attachment-item">
                        <i class="fas fa-${getFileIcon(attachment.type)} attachment-icon"></i>
                        <div class="attachment-info">
                            <h4>${attachment.name}</h4>
                            <p>${attachment.size}</p>
                        </div>
                    </a>
                `).join('')}
            </div>
        `;
    }

    messageDiv.innerHTML = `
        <img src="${message.avatar}" alt="${message.author}" class="message-avatar">
        <div class="message-content">
            <div class="message-header">
                <span class="message-author">${message.author}</span>
                <span class="message-time">${message.time}</span>
            </div>
            <div class="message-text">${message.text}</div>
            ${attachmentsHtml}
        </div>
    `;

    return messageDiv;
}

// Setup Chat Modal
function setupChatModal() {
    const modal = document.getElementById('discussionChatModal');
    const closeBtn = document.getElementById('closeChatModal');
    const sendBtn = document.getElementById('sendMessageBtn');
    const messageInput = document.getElementById('chatMessageInput');

    closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });

    // Send message on Enter (Shift+Enter for new line)
    messageInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    sendBtn.addEventListener('click', sendMessage);

    // Auto-resize textarea
    messageInput.addEventListener('input', function() {
        this.style.height = 'auto';
        this.style.height = Math.min(this.scrollHeight, 120) + 'px';
    });
}

// Send Message
function sendMessage() {
    const messageInput = document.getElementById('chatMessageInput');
    const message = messageInput.value.trim();
    
    if (!message) return;

    const modal = document.getElementById('discussionChatModal');
    const discussionId = modal.getAttribute('data-current-discussion');
    
    if (!discussionId) return;

    // Create new message
    const newMessage = {
        id: Date.now(),
        author: 'أحمد محمد',
        avatar: 'https://via.placeholder.com/40',
        text: message,
        time: 'الآن',
        type: 'sent',
        attachments: []
    };

    // Add message to chat
    const messagesContainer = document.getElementById('chatMessages');
    const messageElement = createMessageElement(newMessage);
    messagesContainer.appendChild(messageElement);

    // Clear input and reset height
    messageInput.value = '';
    messageInput.style.height = 'auto';

    // Scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    // In a real app, you would send this message to the server
    console.log('Sending message:', newMessage);
}

// Setup File Upload
function setupFileUpload() {
    const fileAttachmentBtn = document.getElementById('fileAttachmentBtn');
    const imageAttachmentBtn = document.getElementById('imageAttachmentBtn');
    const fileUploadModal = document.getElementById('fileUploadModal');
    const fileInput = document.getElementById('fileInput');
    const fileUploadArea = document.getElementById('fileUploadArea');
    const closeFileUploadModal = document.getElementById('closeFileUploadModal');
    const cancelUpload = document.getElementById('cancelUpload');
    const uploadFiles = document.getElementById('uploadFiles');

    // Open file upload modal
    fileAttachmentBtn.addEventListener('click', () => {
        fileUploadModal.classList.add('active');
    });

    imageAttachmentBtn.addEventListener('click', () => {
        fileInput.accept = '.jpg,.jpeg,.png,.gif';
        fileUploadModal.classList.add('active');
    });

    // Close file upload modal
    closeFileUploadModal.addEventListener('click', closeFileUpload);
    cancelUpload.addEventListener('click', closeFileUpload);

    fileUploadModal.addEventListener('click', (e) => {
        if (e.target === fileUploadModal) {
            closeFileUpload();
        }
    });

    // File input change
    fileInput.addEventListener('change', handleFileSelect);

    // Drag and drop
    fileUploadArea.addEventListener('click', () => fileInput.click());
    fileUploadArea.addEventListener('dragover', handleDragOver);
    fileUploadArea.addEventListener('dragleave', handleDragLeave);
    fileUploadArea.addEventListener('drop', handleDrop);

    // Upload files
    uploadFiles.addEventListener('click', handleFileUpload);
}

// File Upload Handlers
function handleFileSelect(e) {
    const files = Array.from(e.target.files);
    displayFilePreview(files);
}

function handleDragOver(e) {
            e.preventDefault();
    e.currentTarget.classList.add('dragover');
}

function handleDragLeave(e) {
    e.preventDefault();
    e.currentTarget.classList.remove('dragover');
}

function handleDrop(e) {
    e.preventDefault();
    e.currentTarget.classList.remove('dragover');
    const files = Array.from(e.dataTransfer.files);
    displayFilePreview(files);
}

function displayFilePreview(files) {
    const previewContainer = document.getElementById('filePreview');
    previewContainer.innerHTML = '';

    files.forEach((file, index) => {
        const fileElement = document.createElement('div');
        fileElement.className = 'file-preview-item';
        fileElement.innerHTML = `
            <i class="fas fa-${getFileIcon(file.name)} file-preview-icon"></i>
            <div class="file-preview-info">
                <h4>${file.name}</h4>
                <p>${formatFileSize(file.size)}</p>
            </div>
            <button class="file-preview-remove" onclick="removeFile(${index})">
                <i class="fas fa-times"></i>
            </button>
        `;
        previewContainer.appendChild(fileElement);
    });
}

function removeFile(index) {
    // In a real app, you would remove the file from the selected files array
    console.log('Removing file at index:', index);
    // For now, just remove the preview element
    const previewContainer = document.getElementById('filePreview');
    const fileElements = previewContainer.querySelectorAll('.file-preview-item');
    if (fileElements[index]) {
        fileElements[index].remove();
    }
}

function handleFileUpload() {
    // In a real app, you would upload the files to the server
    console.log('Uploading files...');
    showNotification('تم رفع الملفات بنجاح', 'success');
    closeFileUpload();
}

function closeFileUpload() {
    const fileUploadModal = document.getElementById('fileUploadModal');
    const fileInput = document.getElementById('fileInput');
    const filePreview = document.getElementById('filePreview');
    
    fileUploadModal.classList.remove('active');
    fileInput.value = '';
    filePreview.innerHTML = '';
}

// Setup Filters
function setupFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.getAttribute('data-filter');
            
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            // Filter discussions
            filterDiscussions(filter);
        });
    });
}

// Filter Discussions
function filterDiscussions(filter) {
    const discussionItems = document.querySelectorAll('.discussion-item');
    
            discussionItems.forEach(item => {
                const category = item.getAttribute('data-category');
        
                if (filter === 'all' || category === filter) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
}

// Setup Search
function setupSearch() {
    const searchInput = document.querySelector('.search-box input');
    
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        searchDiscussions(searchTerm);
    });
}

// Search Discussions
function searchDiscussions(searchTerm) {
    const discussionItems = document.querySelectorAll('.discussion-item');
            
            discussionItems.forEach(item => {
                const title = item.querySelector('h2').textContent.toLowerCase();
                const content = item.querySelector('p').textContent.toLowerCase();
        const author = item.querySelector('.author-info h3').textContent.toLowerCase();
        
        if (title.includes(searchTerm) || content.includes(searchTerm) || author.includes(searchTerm)) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
}

// Setup New Discussion Modal
function setupNewDiscussionModal() {
    const newBtn = document.getElementById('newDiscussionBtn');
    const modal = document.getElementById('newDiscussionModal');
    const closeBtn = document.getElementById('closeModal');
    const cancelBtn = document.getElementById('cancelAdd');
    const form = document.getElementById('newDiscussionForm');

    newBtn.addEventListener('click', () => {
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
        const discussionData = {
            title: formData.get('discussionTitle'),
            category: formData.get('discussionCategory'),
            content: formData.get('discussionContent'),
            tags: formData.get('discussionTags')
        };

        // In a real app, you would send this data to the server
        console.log('New discussion data:', discussionData);
        
        // Show success message
        showNotification('تم إنشاء النقاش بنجاح', 'success');
        
        // Close modal and reset form
        modal.classList.remove('active');
        form.reset();
    });
}

// Helper Functions
function getFileIcon(filename) {
    const extension = filename.split('.').pop().toLowerCase();
    const iconMap = {
        'pdf': 'file-pdf',
        'doc': 'file-word',
        'docx': 'file-word',
        'txt': 'file-alt',
        'zip': 'file-archive',
        'rar': 'file-archive',
        'jpg': 'file-image',
        'jpeg': 'file-image',
        'png': 'file-image',
        'gif': 'file-image',
        'fig': 'palette',
        'sql': 'database'
    };
    return iconMap[extension] || 'file-alt';
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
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
