// Profile Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initializeProfile();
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

function initializeProfile() {
    setupProfileNavigation();
    setupPasswordToggles();
    setupForgotPassword();
    setupVerificationCode();
    setupAvatarEdit();
}

// Profile Navigation
function setupProfileNavigation() {
    const navLinks = document.querySelectorAll('.profile-nav-link');
    const sections = document.querySelectorAll('.profile-section');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links and sections
            navLinks.forEach(l => l.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Show corresponding section
            const targetSection = this.getAttribute('data-section');
            const targetElement = document.getElementById(targetSection);
            if (targetElement) {
                targetElement.classList.add('active');
            }
        });
    });
}

// Password Toggle Functionality
function setupPasswordToggles() {
    const passwordToggles = document.querySelectorAll('.password-toggle');
    
    passwordToggles.forEach(toggle => {
        toggle.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            const input = document.getElementById(targetId);
            const icon = this.querySelector('i');
            
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
                this.classList.add('show-password');
            } else {
                input.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
                this.classList.remove('show-password');
            }
        });
    });
}

// Forgot Password Modal
function setupForgotPassword() {
    const forgotPasswordBtn = document.getElementById('forgotPasswordBtn');
    const forgotPasswordModal = document.getElementById('forgotPasswordModal');
    const closeForgotPasswordModal = document.getElementById('closeForgotPasswordModal');
    const cancelForgotBtn = document.getElementById('cancelForgotBtn');
    const sendVerificationBtn = document.getElementById('sendVerificationBtn');
    const verifyCodeBtn = document.getElementById('verifyCodeBtn');
    const resendCodeBtn = document.getElementById('resendCodeBtn');
    const resetPasswordBtn = document.getElementById('resetPasswordBtn');

    // Open modal
    if (forgotPasswordBtn) {
        forgotPasswordBtn.addEventListener('click', function() {
            forgotPasswordModal.classList.add('active');
            showForgotPasswordStep('emailStep');
        });
    }

    // Close modal
    function closeModal() {
        forgotPasswordModal.classList.remove('active');
        resetForgotPasswordForm();
    }

    if (closeForgotPasswordModal) {
        closeForgotPasswordModal.addEventListener('click', closeModal);
    }

    if (cancelForgotBtn) {
        cancelForgotBtn.addEventListener('click', closeModal);
    }

    // Close modal when clicking outside
    forgotPasswordModal.addEventListener('click', function(e) {
        if (e.target === this) {
            closeModal();
        }
    });

    // Send verification code
    if (sendVerificationBtn) {
        sendVerificationBtn.addEventListener('click', function() {
            const email = document.getElementById('forgotEmail').value;
            if (validateEmail(email)) {
                // Simulate sending verification code
                showNotification('تم إرسال رمز التحقق إلى بريدك الإلكتروني', 'success');
                // Populate verification email
                document.getElementById('verificationEmail').textContent = email;
                showForgotPasswordStep('verificationStep');
            } else {
                showNotification('يرجى إدخال بريد إلكتروني صحيح', 'error');
            }
        });
    }

    // Verify code
    if (verifyCodeBtn) {
        verifyCodeBtn.addEventListener('click', function() {
            const code = getVerificationCode();
            if (code.length === 6 && /^\d{6}$/.test(code)) {
                showNotification('تم التحقق من الرمز بنجاح', 'success');
                showForgotPasswordStep('newPasswordStep');
            } else {
                showNotification('يرجى إدخال رمز التحقق المكون من 6 أرقام', 'error');
            }
        });
    }

    // Resend code
    if (resendCodeBtn) {
        resendCodeBtn.addEventListener('click', function() {
            showNotification('تم إعادة إرسال رمز التحقق', 'success');
        });
    }

    // Reset password
    if (resetPasswordBtn) {
        resetPasswordBtn.addEventListener('click', function() {
            const newPassword = document.getElementById('newForgotPassword').value;
            const confirmPassword = document.getElementById('confirmForgotPassword').value;
            
            if (newPassword && newPassword === confirmPassword) {
                showNotification('تم إعادة تعيين كلمة المرور بنجاح', 'success');
                closeModal();
            } else {
                showNotification('كلمات المرور غير متطابقة', 'error');
            }
        });
    }
}

// Show specific step in forgot password modal
function showForgotPasswordStep(stepId) {
    const steps = document.querySelectorAll('.forgot-password-step');
    steps.forEach(step => step.classList.remove('active'));
    
    const targetStep = document.getElementById(stepId);
    if (targetStep) {
        targetStep.classList.add('active');
    }
}

// Reset forgot password form
function resetForgotPasswordForm() {
    document.getElementById('forgotEmail').value = '';
    document.getElementById('newForgotPassword').value = '';
    document.getElementById('confirmForgotPassword').value = '';
    
    const codeInputs = document.querySelectorAll('.code-input');
    codeInputs.forEach(input => {
        input.value = '';
        input.classList.remove('filled');
    });
    
    showForgotPasswordStep('emailStep');
}

// Verification Code Input
function setupVerificationCode() {
    const codeInputs = document.querySelectorAll('.code-input');
    
    codeInputs.forEach((input, index) => {
        input.addEventListener('input', function(e) {
            const value = e.target.value;
            
            // Only allow numbers
            if (!/^\d*$/.test(value)) {
                e.target.value = '';
                return;
            }
            
            if (value.length === 1) {
                input.classList.add('filled');
                
                // Move to next input
                if (index < codeInputs.length - 1) {
                    codeInputs[index + 1].focus();
                }
            } else {
                input.classList.remove('filled');
            }
        });
        
        input.addEventListener('keydown', function(e) {
            if (e.key === 'Backspace' && !e.target.value && index > 0) {
                codeInputs[index - 1].focus();
            }
        });
        
        input.addEventListener('paste', function(e) {
            e.preventDefault();
            const pastedData = e.clipboardData.getData('text');
            const numbers = pastedData.replace(/\D/g, '').slice(0, 6);
            
            if (numbers.length === 6) {
                codeInputs.forEach((input, i) => {
                    input.value = numbers[i] || '';
                    input.classList.toggle('filled', !!numbers[i]);
                });
            }
        });
    });
}

// Get verification code from inputs
function getVerificationCode() {
    const codeInputs = document.querySelectorAll('.code-input');
    return Array.from(codeInputs).map(input => input.value).join('');
}

// Avatar Edit with Dropdown
function setupAvatarEdit() {
    const editAvatarBtn = document.getElementById('editAvatarBtn');
    const avatarDropdown = document.getElementById('avatarDropdown');
    const avatarFileInput = document.getElementById('avatarFileInput');
    const avatarViewModal = document.getElementById('avatarViewModal');
    const closeAvatarViewModal = document.getElementById('closeAvatarViewModal');
    const closeAvatarViewBtn = document.getElementById('closeAvatarViewBtn');
    const downloadAvatarBtn = document.getElementById('downloadAvatarBtn');
    
    // Toggle dropdown
    if (editAvatarBtn && avatarDropdown) {
        editAvatarBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            
            if (avatarDropdown.classList.contains('active')) {
                avatarDropdown.classList.remove('active');
            } else {
                // Calculate position for dropdown
                const btnRect = editAvatarBtn.getBoundingClientRect();
                const dropdownHeight = 160; // Approximate height of dropdown
                const dropdownWidth = window.innerWidth <= 768 ? 180 : 200;
                
                // Position dropdown above the button
                avatarDropdown.style.top = (btnRect.top - dropdownHeight - 10) + 'px';
                
                // Calculate left position to keep dropdown within viewport
                let leftPosition = btnRect.right - dropdownWidth;
                if (leftPosition < 10) { // If too close to left edge
                    leftPosition = 10;
                } else if (leftPosition + dropdownWidth > window.innerWidth - 10) { // If too close to right edge
                    leftPosition = window.innerWidth - dropdownWidth - 10;
                }
                
                avatarDropdown.style.left = leftPosition + 'px';
                
                avatarDropdown.classList.add('active');
            }
        });
    }
    
    // Close dropdown when clicking outside
    document.addEventListener('click', function(e) {
        if (avatarDropdown && !avatarDropdown.contains(e.target) && !editAvatarBtn.contains(e.target)) {
            avatarDropdown.classList.remove('active');
        }
    });
    
    // Change Avatar Option
    const changeAvatarOption = document.getElementById('changeAvatarOption');
    if (changeAvatarOption) {
        changeAvatarOption.addEventListener('click', function() {
            avatarDropdown.classList.remove('active');
            avatarFileInput.click();
        });
    }
    
    // View Avatar Option
    const viewAvatarOption = document.getElementById('viewAvatarOption');
    if (viewAvatarOption) {
        viewAvatarOption.addEventListener('click', function() {
            avatarDropdown.classList.remove('active');
            const avatarImg = document.querySelector('.profile-avatar img');
            const avatarViewImage = document.getElementById('avatarViewImage');
            avatarViewImage.src = avatarImg.src;
            avatarViewModal.classList.add('active');
        });
    }
    
    // Download Avatar Option
    const downloadAvatarOption = document.getElementById('downloadAvatarOption');
    if (downloadAvatarOption) {
        downloadAvatarOption.addEventListener('click', function() {
            avatarDropdown.classList.remove('active');
            downloadAvatar();
        });
    }
    
    // Delete Avatar Option
    const deleteAvatarOption = document.getElementById('deleteAvatarOption');
    if (deleteAvatarOption) {
        deleteAvatarOption.addEventListener('click', function() {
            avatarDropdown.classList.remove('active');
            if (confirm('هل أنت متأكد من حذف الصورة الشخصية؟')) {
                deleteAvatar();
            }
        });
    }
    
    // File input change handler
    if (avatarFileInput) {
        avatarFileInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                if (file.size > 5 * 1024 * 1024) { // 5MB limit
                    showNotification('حجم الملف كبير جداً. الحد الأقصى 5 ميجابايت', 'error');
                    return;
                }
                
                const reader = new FileReader();
                reader.onload = function(e) {
                    const avatarImg = document.querySelector('.profile-avatar img');
                    avatarImg.src = e.target.result;
                    showNotification('تم تحديث الصورة الشخصية بنجاح', 'success');
                };
                reader.readAsDataURL(file);
            }
        });
    }
    
    // Close avatar view modal
    function closeAvatarModal() {
        avatarViewModal.classList.remove('active');
    }
    
    if (closeAvatarViewModal) {
        closeAvatarViewModal.addEventListener('click', closeAvatarModal);
    }
    
    if (closeAvatarViewBtn) {
        closeAvatarViewBtn.addEventListener('click', closeAvatarModal);
    }
    
    // Close modal when clicking outside
    avatarViewModal.addEventListener('click', function(e) {
        if (e.target === avatarViewModal) {
            closeAvatarModal();
        }
    });
    
    // Download avatar from view modal
    if (downloadAvatarBtn) {
        downloadAvatarBtn.addEventListener('click', function() {
            downloadAvatar();
        });
    }
    
    // Download avatar function
    function downloadAvatar() {
        const avatarImg = document.querySelector('.profile-avatar img');
        const link = document.createElement('a');
        link.href = avatarImg.src;
        link.download = 'profile-avatar.jpg';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showNotification('تم بدء تحميل الصورة', 'success');
    }
    
    // Delete avatar function
    function deleteAvatar() {
        const avatarImg = document.querySelector('.profile-avatar img');
        avatarImg.src = 'https://via.placeholder.com/180?text=صورة+شخصية';
        showNotification('تم حذف الصورة الشخصية', 'success');
    }
}

// Utility Functions
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span>${message}</span>
            <button class="notification-close">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Close button
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (document.body.contains(notification)) {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }
    }, 5000);
}
