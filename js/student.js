/* ============================================================
   student.js — Student Portal Logic
   LPU EcoClean  |  CSE326  |  G12-EcoClean
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {
    initializeStorage();
    setupComplaintForm();
    setupImageUpload();
    setupCharCounter();
    setupFeedControls();
    setupTeamModal();
    renderFeed();
});

/* ==================== COMPLAINT FORM ==================== */

function setupComplaintForm() {
    var form = document.getElementById('complaintForm');

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!validateForm()) return;

        var isAnonymous = document.getElementById('anonymous').checked;

        var data = {
            studentName: isAnonymous ? 'Anonymous' : document.getElementById('studentName').value.trim(),
            regNumber:   isAnonymous ? 'N/A' : document.getElementById('regNumber').value.trim(),
            category:    document.getElementById('category').value,
            priority:    document.getElementById('priority').value,
            location:    document.getElementById('location').value,
            floor:       document.getElementById('floor').value,
            roomArea:    document.getElementById('roomArea').value.trim(),
            description: document.getElementById('description').value.trim(),
            image:       currentImage,
            anonymous:   isAnonymous
        };

        var complaint = addComplaint(data);
        showToast('Incident logged under Ticket ID: ' + complaint.id, 'success');
        form.reset();
        clearImagePreview();
        document.getElementById('charCount').textContent = '0 / 500';
        clearValidationErrors();
        renderFeed();
    });
}

/* ---------- Validation ---------- */

function validateForm() {
    var valid = true;
    var isAnonymous = document.getElementById('anonymous').checked;

    // Student Name
    if (!isAnonymous) {
        var name = document.getElementById('studentName').value.trim();
        if (!name) {
            showFieldError('studentName', 'nameError', 'Full name is required for verification');
            valid = false;
        } else {
            clearFieldError('studentName', 'nameError');
        }
    } else {
        clearFieldError('studentName', 'nameError');
    }

    // Registration Number
    if (!isAnonymous) {
        var reg = document.getElementById('regNumber').value.trim();
        if (!reg) {
            showFieldError('regNumber', 'regError', 'Registration number is required');
            valid = false;
        } else if (!/^\d{8}$/.test(reg)) {
            showFieldError('regNumber', 'regError', 'Registration number must be exactly 8 digits');
            valid = false;
        } else {
            clearFieldError('regNumber', 'regError');
        }
    } else {
        clearFieldError('regNumber', 'regError');
    }

    // Category
    if (!document.getElementById('category').value) {
        showFieldError('category', 'categoryError', 'Select an incident category');
        valid = false;
    } else {
        clearFieldError('category', 'categoryError');
    }

    // Priority
    if (!document.getElementById('priority').value) {
        showFieldError('priority', 'priorityError', 'Select an urgency level');
        valid = false;
    } else {
        clearFieldError('priority', 'priorityError');
    }

    // Location
    if (!document.getElementById('location').value) {
        showFieldError('location', 'locationError', 'Select campus block / location');
        valid = false;
    } else {
        clearFieldError('location', 'locationError');
    }

    // Description
    var desc = document.getElementById('description').value.trim();
    if (!desc) {
        showFieldError('description', 'descError', 'Provide a detailed description');
        valid = false;
    } else if (desc.length < 20) {
        showFieldError('description', 'descError', 'Description must be at least 20 characters long');
        valid = false;
    } else {
        clearFieldError('description', 'descError');
    }

    return valid;
}

function showFieldError(fieldId, errorId, message) {
    document.getElementById(fieldId).classList.add('invalid');
    document.getElementById(errorId).textContent = message;
}

function clearFieldError(fieldId, errorId) {
    document.getElementById(fieldId).classList.remove('invalid');
    document.getElementById(errorId).textContent = '';
}

function clearValidationErrors() {
    document.querySelectorAll('.invalid').forEach(function (el) {
        el.classList.remove('invalid');
    });
    document.querySelectorAll('.error-msg').forEach(function (el) {
        el.textContent = '';
    });
}

/* ==================== IMAGE UPLOAD ==================== */

var currentImage = null;

function setupImageUpload() {
    var uploadArea   = document.getElementById('uploadArea');
    var fileInput    = document.getElementById('imageUpload');
    var placeholder  = document.getElementById('uploadPlaceholder');
    var previewDiv   = document.getElementById('imagePreview');
    var previewImg   = document.getElementById('previewImg');
    var removeBtn    = document.getElementById('removeImg');

    uploadArea.addEventListener('click', function (e) {
        if (e.target === removeBtn || removeBtn.contains(e.target)) return;
        fileInput.click();
    });

    uploadArea.addEventListener('dragover', function (e) {
        e.preventDefault();
        uploadArea.style.borderColor = 'var(--riso-green)';
    });
    uploadArea.addEventListener('dragleave', function () {
        uploadArea.style.borderColor = '';
    });
    uploadArea.addEventListener('drop', function (e) {
        e.preventDefault();
        uploadArea.style.borderColor = '';
        if (e.dataTransfer.files.length) {
            handleImageFile(e.dataTransfer.files[0]);
        }
    });

    fileInput.addEventListener('change', function () {
        if (fileInput.files.length) {
            handleImageFile(fileInput.files[0]);
        }
    });

    removeBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        clearImagePreview();
    });

    function handleImageFile(file) {
        if (!file.type.startsWith('image/')) {
            showToast('Supported formats: JPG, PNG', 'error');
            return;
        }
        if (file.size > 2 * 1024 * 1024) {
            showToast('File size exceeds 2 MB limit', 'error');
            return;
        }
        var reader = new FileReader();
        reader.onload = function (e) {
            currentImage = e.target.result;
            var container = document.getElementById('previewImgContainer');
            if (container) {
                container.innerHTML = '<img id="previewImg" src="' + currentImage + '" alt="Incident Preview">';
            }
            placeholder.style.display = 'none';
            previewDiv.style.display  = 'block';
        };
        reader.readAsDataURL(file);
    }
}

function clearImagePreview() {
    currentImage = null;
    document.getElementById('imageUpload').value = '';
    var container = document.getElementById('previewImgContainer');
    if (container) {
        container.innerHTML = '';
    }
    document.getElementById('uploadPlaceholder').style.display = '';
    document.getElementById('imagePreview').style.display = 'none';
}

/* ==================== CHARACTER COUNTER ==================== */

function setupCharCounter() {
    var desc    = document.getElementById('description');
    var counter = document.getElementById('charCount');
    desc.addEventListener('input', function () {
        counter.textContent = desc.value.length + ' / 500';
    });
}

/* ==================== FEED (Tracking) ==================== */

var currentFeedFilter = 'all';
var currentSearchTerm = '';

function setupFeedControls() {
    // Segmented tab buttons
    document.querySelectorAll('.seg-btn').forEach(function (tab) {
        tab.addEventListener('click', function () {
            document.querySelectorAll('.seg-btn').forEach(function (t) {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');
            currentFeedFilter = tab.getAttribute('data-status');
            renderFeed();
        });
    });

    // Search input
    document.getElementById('searchTicket').addEventListener('input', function (e) {
        currentSearchTerm = e.target.value.trim().toLowerCase();
        renderFeed();
    });
}

function renderFeed() {
    var list       = document.getElementById('feedList');
    var complaints = getAllComplaints();

    if (currentFeedFilter !== 'all') {
        complaints = complaints.filter(function (c) {
            return c.status === currentFeedFilter;
        });
    }

    if (currentSearchTerm) {
        complaints = complaints.filter(function (c) {
            return c.id.toLowerCase().includes(currentSearchTerm) ||
                   c.category.toLowerCase().includes(currentSearchTerm) ||
                   c.location.toLowerCase().includes(currentSearchTerm) ||
                   c.description.toLowerCase().includes(currentSearchTerm);
        });
    }

    complaints.sort(function (a, b) {
        return new Date(b.createdAt) - new Date(a.createdAt);
    });

    if (complaints.length === 0) {
        list.innerHTML =
            '<div class="empty-state">' +
                '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">' +
                    '<circle cx="12" cy="12" r="10"/>' +
                    '<line x1="8" y1="12" x2="16" y2="12"/>' +
                '</svg>' +
                '<p>No incident records found matching current criteria</p>' +
            '</div>';
        return;
    }

    var html = '';
    complaints.forEach(function (c) {
        html += buildFeedCard(c);
    });
    list.innerHTML = html;

    // Controlled Single-Vote Toggle (Anti-Spam)
    list.querySelectorAll('.upvote-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var id = btn.getAttribute('data-id');
            var userVotes = JSON.parse(localStorage.getItem('ecoclean_user_votes') || '{}');
            var currentlyVoted = !!userVotes[id];

            var result = toggleVoteComplaint(id, currentlyVoted);

            if (result.voted) {
                userVotes[id] = true;
                btn.classList.add('upvoted');
                btn.setAttribute('aria-pressed', 'true');
                showToast('Vote confirmed for ticket ' + id, 'success');
            } else {
                delete userVotes[id];
                btn.classList.remove('upvoted');
                btn.setAttribute('aria-pressed', 'false');
                showToast('Vote removed from ticket ' + id, 'success');
            }

            localStorage.setItem('ecoclean_user_votes', JSON.stringify(userVotes));
            btn.querySelector('.upvote-count').textContent = '(' + result.count + ')';
        });
    });
}

function buildFeedCard(c) {
    var displayName = c.anonymous ? 'Anonymous Member' : c.studentName;
    var timeAgo     = formatTimeAgo(c.createdAt);

    var userVotes = JSON.parse(localStorage.getItem('ecoclean_user_votes') || '{}');
    var isVoted   = !!userVotes[c.id];

    var imageHtml = '';
    if (c.image) {
        imageHtml =
            '<div class="feed-card-image">' +
                '<img src="' + c.image + '" alt="Incident site photo">' +
            '</div>';
    }

    var priorityDotClass = 'dot-' + c.priority.toLowerCase();

    return (
        '<div class="feed-card">' +
            '<div class="feed-card-header">' +
                '<span class="ticket-tag">' + c.id + '</span>' +
                '<div class="feed-card-badges">' +
                    '<span class="badge ' + getStatusBadgeClass(c.status) + '">' + c.status + '</span>' +
                    '<span class="badge ' + getPriorityBadgeClass(c.priority) + '">' +
                        '<span class="p-dot ' + priorityDotClass + '"></span>' + c.priority +
                    '</span>' +
                    '<span class="badge badge-location">' +
                        '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>' +
                        c.location +
                    '</span>' +
                '</div>' +
            '</div>' +
            '<div class="feed-card-body">' +
                imageHtml +
                '<p>' + escapeHtml(c.description) + '</p>' +
            '</div>' +
            '<div class="feed-card-footer">' +
                '<div class="feed-meta-group">' +
                    '<span class="feed-meta-item">' +
                        '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>' +
                        displayName +
                    '</span>' +
                    '<span class="feed-meta-item">' +
                        '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>' +
                        timeAgo +
                    '</span>' +
                '</div>' +
                '<button class="upvote-btn ' + (isVoted ? 'upvoted' : '') + '" data-id="' + c.id + '" type="button" aria-pressed="' + isVoted + '" aria-label="Vote for this incident report">' +
                    '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="18 15 12 9 6 15"/></svg>' +
                    '<span>Vote</span>' +
                    '<span class="upvote-count">(' + c.upvotes + ')</span>' +
                '</button>' +
            '</div>' +
        '</div>'
    );
}

/* ==================== TEAM INFO MODAL ==================== */

function setupTeamModal() {
    var modal = document.getElementById('teamModal');
    var openBtn = document.getElementById('teamInfoBtn');
    var closeBtn = document.getElementById('closeTeamModal');

    if (openBtn) {
        openBtn.addEventListener('click', function () {
            modal.classList.add('active');
        });
    }
    if (closeBtn) {
        closeBtn.addEventListener('click', function () {
            modal.classList.remove('active');
        });
    }
    modal.addEventListener('click', function (e) {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
}

/* ==================== TOAST ==================== */

function showToast(message, type) {
    var toast     = document.getElementById('toast');
    var toastIcon = document.getElementById('toastIcon');
    var toastMsg  = document.getElementById('toastMessage');

    toastMsg.textContent = message;

    if (type === 'error') {
        toast.classList.add('error');
        toastIcon.innerHTML =
            '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">' +
                '<line x1="18" y1="6" x2="6" y2="18"/>' +
                '<line x1="6" y1="6" x2="18" y2="18"/>' +
            '</svg>';
    } else {
        toast.classList.remove('error');
        toastIcon.innerHTML =
            '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">' +
                '<polyline points="20 6 9 17 4 12"/>' +
            '</svg>';
    }

    toast.classList.add('show');
    setTimeout(function () { toast.classList.remove('show'); }, 3800);
}

/* ==================== HELPERS ==================== */

function getStatusBadgeClass(status) {
    var map = {
        'Pending':     'badge-pending',
        'In Progress': 'badge-progress',
        'Resolved':    'badge-resolved',
        'Closed':      'badge-closed'
    };
    return map[status] || 'badge-pending';
}

function getPriorityBadgeClass(priority) {
    var map = {
        'Low':    'badge-low',
        'Medium': 'badge-medium',
        'High':   'badge-high',
        'Urgent': 'badge-urgent'
    };
    return map[priority] || 'badge-medium';
}

function formatTimeAgo(dateStr) {
    var now  = new Date();
    var date = new Date(dateStr);
    var diff = Math.floor((now - date) / 1000);

    if (diff < 60)    return 'just now';
    if (diff < 3600)  return Math.floor(diff / 60) + 'm ago';
    if (diff < 86400) return Math.floor(diff / 3600) + 'h ago';
    var days = Math.floor(diff / 86400);
    if (days === 1) return '1d ago';
    if (days < 30)  return days + 'd ago';
    return formatDate(dateStr);
}

function formatDate(dateStr) {
    var d = new Date(dateStr);
    var day   = d.getDate().toString().padStart(2, '0');
    var month = (d.getMonth() + 1).toString().padStart(2, '0');
    var year  = d.getFullYear();
    return day + '/' + month + '/' + year;
}

function escapeHtml(str) {
    var div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}
