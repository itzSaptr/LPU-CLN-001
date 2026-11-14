/* ============================================================
   app.js — Main Application Logic
   LPU EcoClean  |  CSE326  |  G12-EcoClean
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {
    initializeStorage();
    initApp();
});

/* ==================== APPLICATION INIT ==================== */

function initApp() {
    setupNavigation();
    setupComplaintForm();
    setupImageUpload();
    setupCharCounter();
    setupFeedControls();
    setupAdminFilters();
    setupModals();
    setupExport();

    renderFeed();
    renderAdminDashboard();
}

/* ==================== NAVIGATION ==================== */

function setupNavigation() {
    var tabs = document.querySelectorAll('.nav-tab');
    tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
            tabs.forEach(function (t) { t.classList.remove('active'); });
            tab.classList.add('active');

            var target = tab.getAttribute('data-view');
            document.querySelectorAll('.view').forEach(function (v) {
                v.classList.remove('active');
            });

            if (target === 'student') {
                document.getElementById('studentView').classList.add('active');
            } else {
                document.getElementById('adminView').classList.add('active');
                renderAdminDashboard();
            }
        });
    });
}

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
        showToast('Report submitted! Ticket: ' + complaint.id, 'success');
        form.reset();
        clearImagePreview();
        document.getElementById('charCount').textContent = '0 / 500';
        clearValidationErrors();

        renderFeed();
        renderAdminDashboard();
    });
}

/* ---------- Validation ---------- */

function validateForm() {
    var valid = true;

    var isAnonymous = document.getElementById('anonymous').checked;

    // Name
    if (!isAnonymous) {
        var name = document.getElementById('studentName').value.trim();
        if (!name) {
            showFieldError('studentName', 'nameError', 'Please enter your name');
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
            showFieldError('regNumber', 'regError', 'Please enter your registration number');
            valid = false;
        } else if (!/^\d{8}$/.test(reg)) {
            showFieldError('regNumber', 'regError', 'Registration number must be 8 digits');
            valid = false;
        } else {
            clearFieldError('regNumber', 'regError');
        }
    } else {
        clearFieldError('regNumber', 'regError');
    }

    // Category
    if (!document.getElementById('category').value) {
        showFieldError('category', 'categoryError', 'Please select a category');
        valid = false;
    } else {
        clearFieldError('category', 'categoryError');
    }

    // Priority
    if (!document.getElementById('priority').value) {
        showFieldError('priority', 'priorityError', 'Please select a priority level');
        valid = false;
    } else {
        clearFieldError('priority', 'priorityError');
    }

    // Location
    if (!document.getElementById('location').value) {
        showFieldError('location', 'locationError', 'Please select a location');
        valid = false;
    } else {
        clearFieldError('location', 'locationError');
    }

    // Description
    var desc = document.getElementById('description').value.trim();
    if (!desc) {
        showFieldError('description', 'descError', 'Please describe the issue');
        valid = false;
    } else if (desc.length < 20) {
        showFieldError('description', 'descError', 'Description must be at least 20 characters');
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

    // Click to open file picker
    uploadArea.addEventListener('click', function (e) {
        if (e.target === removeBtn || removeBtn.contains(e.target)) return;
        fileInput.click();
    });

    // Drag & drop
    uploadArea.addEventListener('dragover', function (e) {
        e.preventDefault();
        uploadArea.style.borderColor = 'var(--accent)';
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
        // Validate type
        if (!file.type.startsWith('image/')) {
            showToast('Please upload an image file (JPG, PNG)', 'error');
            return;
        }
        // Validate size (2 MB)
        if (file.size > 2 * 1024 * 1024) {
            showToast('Image must be under 2 MB', 'error');
            return;
        }

        var reader = new FileReader();
        reader.onload = function (e) {
            currentImage       = e.target.result;
            previewImg.src     = currentImage;
            placeholder.style.display = 'none';
            previewDiv.style.display  = 'block';
        };
        reader.readAsDataURL(file);
    }
}

function clearImagePreview() {
    currentImage = null;
    document.getElementById('imageUpload').value        = '';
    document.getElementById('previewImg').src            = '';
    document.getElementById('uploadPlaceholder').style.display = '';
    document.getElementById('imagePreview').style.display      = 'none';
}

/* ==================== CHARACTER COUNTER ==================== */

function setupCharCounter() {
    var desc    = document.getElementById('description');
    var counter = document.getElementById('charCount');
    desc.addEventListener('input', function () {
        counter.textContent = desc.value.length + ' / 500';
    });
}

/* ==================== FEED (Student Tracking) ==================== */

var currentFeedFilter = 'all';
var currentSearchTerm = '';

function setupFeedControls() {
    // Status filter tabs
    document.querySelectorAll('.filter-tab').forEach(function (tab) {
        tab.addEventListener('click', function () {
            document.querySelectorAll('.filter-tab').forEach(function (t) {
                t.classList.remove('active');
            });
            tab.classList.add('active');
            currentFeedFilter = tab.getAttribute('data-status');
            renderFeed();
        });
    });

    // Search
    document.getElementById('searchTicket').addEventListener('input', function (e) {
        currentSearchTerm = e.target.value.trim().toLowerCase();
        renderFeed();
    });
}

function renderFeed() {
    var list       = document.getElementById('feedList');
    var complaints = getAllComplaints();

    // Apply filter
    if (currentFeedFilter !== 'all') {
        complaints = complaints.filter(function (c) {
            return c.status === currentFeedFilter;
        });
    }

    // Apply search
    if (currentSearchTerm) {
        complaints = complaints.filter(function (c) {
            return c.id.toLowerCase().includes(currentSearchTerm) ||
                   c.category.toLowerCase().includes(currentSearchTerm) ||
                   c.location.toLowerCase().includes(currentSearchTerm) ||
                   c.description.toLowerCase().includes(currentSearchTerm);
        });
    }

    // Sort newest first
    complaints.sort(function (a, b) {
        return new Date(b.createdAt) - new Date(a.createdAt);
    });

    // Empty state
    if (complaints.length === 0) {
        list.innerHTML =
            '<div class="empty-state">' +
                '<div class="empty-icon">📭</div>' +
                '<p>No reports found</p>' +
            '</div>';
        return;
    }

    var html = '';
    complaints.forEach(function (c) {
        html += buildFeedCard(c);
    });
    list.innerHTML = html;

    // Wire upvote buttons
    list.querySelectorAll('.upvote-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var id       = btn.getAttribute('data-id');
            var newCount = upvoteComplaint(id);
            btn.querySelector('.upvote-count').textContent = newCount;
            btn.classList.add('upvoted');
        });
    });
}

function buildFeedCard(c) {
    var displayName = c.anonymous ? 'Anonymous' : c.studentName;
    var timeAgo     = formatTimeAgo(c.createdAt);

    var imageHtml = '';
    if (c.image) {
        imageHtml =
            '<div class="feed-card-image">' +
                '<img src="' + c.image + '" alt="Issue photo">' +
            '</div>';
    }

    return (
        '<div class="feed-card">' +
            '<div class="feed-card-header">' +
                '<span class="ticket-id">' + c.id + '</span>' +
                '<span class="badge ' + getStatusBadgeClass(c.status) + '">' + c.status + '</span>' +
            '</div>' +
            '<div class="feed-card-meta">' +
                '<span class="badge badge-category">' + c.category + '</span>' +
                '<span class="badge ' + getPriorityBadgeClass(c.priority) + '">' + c.priority + '</span>' +
                '<span class="badge" style="background:#F3F4F6;color:#374151;">📍 ' + c.location + '</span>' +
            '</div>' +
            '<div class="feed-card-body">' +
                imageHtml +
                '<p>' + escapeHtml(c.description) + '</p>' +
            '</div>' +
            '<div class="feed-card-footer">' +
                '<span class="feed-time">👤 ' + displayName + ' &nbsp;·&nbsp; ' + timeAgo + '</span>' +
                '<button class="upvote-btn" data-id="' + c.id + '">' +
                    '👍 <span class="upvote-count">' + c.upvotes + '</span>' +
                '</button>' +
            '</div>' +
        '</div>'
    );
}

/* ==================== ADMIN DASHBOARD ==================== */

function renderAdminDashboard() {
    updateKPIs();
    renderAdminList();
    renderCharts();
}

/* ---------- KPI Cards ---------- */

function updateKPIs() {
    var stats = getStats();
    animateCounter('kpiTotal',    stats.total);
    animateCounter('kpiPending',  stats.pending);
    animateCounter('kpiProgress', stats.inProgress);
    animateCounter('kpiResolved', stats.resolved);
    animateCounter('kpiUrgent',   stats.urgent);
}

function animateCounter(elementId, target) {
    var el      = document.getElementById(elementId);
    var current = parseInt(el.textContent, 10) || 0;
    if (current === target) { el.textContent = target; return; }

    var step  = target > current ? 1 : -1;
    var delay = Math.max(30, Math.floor(300 / Math.abs(target - current)));
    var timer = setInterval(function () {
        current += step;
        el.textContent = current;
        if (current === target) clearInterval(timer);
    }, delay);
}

/* ---------- Admin List ---------- */

function setupAdminFilters() {
    var ids = ['adminFilterBlock', 'adminFilterCategory', 'adminFilterPriority', 'adminFilterStatus'];
    ids.forEach(function (id) {
        document.getElementById(id).addEventListener('change', renderAdminList);
    });

    document.getElementById('clearFiltersBtn').addEventListener('click', function () {
        ids.forEach(function (id) { document.getElementById(id).value = ''; });
        renderAdminList();
    });
}

function renderAdminList() {
    var complaints = getAllComplaints();

    // Apply admin filters
    var block    = document.getElementById('adminFilterBlock').value;
    var category = document.getElementById('adminFilterCategory').value;
    var priority = document.getElementById('adminFilterPriority').value;
    var status   = document.getElementById('adminFilterStatus').value;

    if (block)    complaints = complaints.filter(function (c) { return c.location === block; });
    if (category) complaints = complaints.filter(function (c) { return c.category === category; });
    if (priority) complaints = complaints.filter(function (c) { return c.priority === priority; });
    if (status)   complaints = complaints.filter(function (c) { return c.status   === status; });

    // Sort newest first
    complaints.sort(function (a, b) {
        return new Date(b.createdAt) - new Date(a.createdAt);
    });

    var container = document.getElementById('adminList');

    if (complaints.length === 0) {
        container.innerHTML =
            '<div class="empty-state">' +
                '<div class="empty-icon">📋</div>' +
                '<p>No reports match the selected filters</p>' +
            '</div>';
        return;
    }

    var html = '';
    complaints.forEach(function (c) {
        html +=
            '<div class="admin-row">' +
                '<span class="ticket-id">' + c.id + '</span>' +
                '<div class="admin-row-info">' +
                    '<h4>' + c.category + ' — ' + c.location + '</h4>' +
                    '<p>' + truncateText(c.description, 70) + '</p>' +
                '</div>' +
                '<span class="badge ' + getPriorityBadgeClass(c.priority) + '">' + c.priority + '</span>' +
                '<span class="badge ' + getStatusBadgeClass(c.status) + '">' + c.status + '</span>' +
                '<span class="feed-time">' + formatDate(c.createdAt) + '</span>' +
                '<button class="btn-action" data-id="' + c.id + '">✏️ Manage</button>' +
            '</div>';
    });

    container.innerHTML = html;

    // Wire manage buttons
    container.querySelectorAll('.btn-action').forEach(function (btn) {
        btn.addEventListener('click', function () {
            openActionModal(btn.getAttribute('data-id'));
        });
    });
}

/* ==================== MODALS ==================== */

var currentEditId = null;

function setupModals() {
    // Team Info modal
    document.getElementById('teamInfoBtn').addEventListener('click', function () {
        document.getElementById('teamModal').classList.add('active');
    });
    document.getElementById('closeTeamModal').addEventListener('click', function () {
        document.getElementById('teamModal').classList.remove('active');
    });

    // Action modal close
    document.getElementById('closeActionModal').addEventListener('click', function () {
        document.getElementById('actionModal').classList.remove('active');
    });

    // Click overlay to close
    document.querySelectorAll('.modal-overlay').forEach(function (overlay) {
        overlay.addEventListener('click', function (e) {
            if (e.target === overlay) overlay.classList.remove('active');
        });
    });

    // Save status changes
    document.getElementById('saveStatusBtn').addEventListener('click', function () {
        if (!currentEditId) return;

        var updates = {
            status:          document.getElementById('updateStatus').value,
            assignedTo:      document.getElementById('assignStaff').value.trim(),
            resolutionNotes: document.getElementById('resolutionNotes').value.trim()
        };

        updateComplaint(currentEditId, updates);
        document.getElementById('actionModal').classList.remove('active');
        showToast('Complaint ' + currentEditId + ' updated successfully!', 'success');

        renderAdminDashboard();
        renderFeed();
    });
}

function openActionModal(id) {
    currentEditId  = id;
    var complaint  = getComplaintById(id);
    if (!complaint) return;

    // Populate detail
    var detail = document.getElementById('complaintDetail');
    detail.innerHTML =
        '<p><strong>Ticket:</strong> ' + complaint.id + '</p>' +
        '<p><strong>Category:</strong> ' + complaint.category + '</p>' +
        '<p><strong>Location:</strong> ' + complaint.location +
            (complaint.floor ? ', ' + complaint.floor + ' Floor' : '') +
            (complaint.roomArea ? ', ' + complaint.roomArea : '') + '</p>' +
        '<p><strong>Priority:</strong> ' + complaint.priority + '</p>' +
        '<p><strong>Reported by:</strong> ' + (complaint.anonymous ? 'Anonymous' : complaint.studentName) + '</p>' +
        '<p><strong>Description:</strong> ' + escapeHtml(complaint.description) + '</p>';

    // Set current values
    document.getElementById('updateStatus').value    = complaint.status;
    document.getElementById('assignStaff').value      = complaint.assignedTo || '';
    document.getElementById('resolutionNotes').value  = complaint.resolutionNotes || '';

    document.getElementById('actionModal').classList.add('active');
}

/* ==================== CHARTS ==================== */

function renderCharts() {
    renderBarChart('categoryChart', getCountsByKey('category'), '#52B788');
    renderBarChart('locationChart', getCountsByKey('location'), '#3B82F6');
}

function getCountsByKey(key) {
    var complaints = getAllComplaints();
    var counts     = {};

    complaints.forEach(function (c) {
        var val = c[key];
        counts[val] = (counts[val] || 0) + 1;
    });

    // Sort by count descending
    var sorted = Object.entries(counts).sort(function (a, b) { return b[1] - a[1]; });
    var labels = sorted.map(function (e) { return e[0]; });
    var values = sorted.map(function (e) { return e[1]; });
    return { labels: labels, values: values };
}

function renderBarChart(canvasId, data, color) {
    var canvas = document.getElementById(canvasId);
    if (!canvas) return;
    var ctx    = canvas.getContext('2d');
    var width  = canvas.width;
    var height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    if (!data.labels.length) {
        ctx.fillStyle = '#6C757D';
        ctx.font      = '14px Segoe UI, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('No data available', width / 2, height / 2);
        return;
    }

    var padding     = 60;
    var barAreaWidth = width - padding * 2;
    var barAreaH     = height - padding - 40;
    var maxVal       = Math.max.apply(null, data.values);
    var barWidth     = Math.min(40, (barAreaWidth / data.labels.length) - 12);
    var gap          = (barAreaWidth - barWidth * data.labels.length) / (data.labels.length + 1);

    // Draw horizontal grid lines
    ctx.strokeStyle = '#E5E7EB';
    ctx.lineWidth   = 1;
    for (var i = 0; i <= 4; i++) {
        var y = padding + (barAreaH / 4) * i;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();

        // Y-axis labels
        var val = Math.round(maxVal - (maxVal / 4) * i);
        ctx.fillStyle = '#6C757D';
        ctx.font      = '11px Segoe UI, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(val, padding - 8, y + 4);
    }

    // Draw bars
    data.labels.forEach(function (label, idx) {
        var barH = (data.values[idx] / maxVal) * barAreaH;
        var x    = padding + gap + idx * (barWidth + gap);
        var y    = padding + barAreaH - barH;

        // Bar with rounded top
        ctx.fillStyle = color;
        ctx.beginPath();
        var radius = Math.min(6, barWidth / 2);
        ctx.moveTo(x, y + radius);
        ctx.arcTo(x, y, x + radius, y, radius);
        ctx.arcTo(x + barWidth, y, x + barWidth, y + radius, radius);
        ctx.lineTo(x + barWidth, padding + barAreaH);
        ctx.lineTo(x, padding + barAreaH);
        ctx.closePath();
        ctx.fill();

        // Value on top
        ctx.fillStyle = '#1A1A2E';
        ctx.font      = 'bold 12px Segoe UI, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(data.values[idx], x + barWidth / 2, y - 6);

        // X-axis label (truncated)
        ctx.fillStyle = '#6C757D';
        ctx.font      = '10px Segoe UI, sans-serif';
        ctx.textAlign = 'center';
        var shortLabel = label.length > 10 ? label.substring(0, 9) + '…' : label;
        ctx.fillText(shortLabel, x + barWidth / 2, height - 10);
    });
}

/* ==================== EXPORT ==================== */

function setupExport() {
    // CSV Export
    document.getElementById('exportCSVBtn').addEventListener('click', function () {
        var complaints = getAllComplaints();
        if (!complaints.length) {
            showToast('No data to export', 'error');
            return;
        }

        var headers = ['Ticket ID', 'Student', 'Reg No.', 'Category', 'Priority',
                       'Location', 'Floor', 'Room/Area', 'Description', 'Status',
                       'Upvotes', 'Assigned To', 'Resolution Notes', 'Created', 'Updated'];
        var rows = complaints.map(function (c) {
            return [
                c.id,
                c.anonymous ? 'Anonymous' : c.studentName,
                c.anonymous ? 'N/A' : c.regNumber,
                c.category,
                c.priority,
                c.location,
                c.floor || '',
                c.roomArea || '',
                '"' + c.description.replace(/"/g, '""') + '"',
                c.status,
                c.upvotes,
                c.assignedTo || '',
                c.resolutionNotes ? '"' + c.resolutionNotes.replace(/"/g, '""') + '"' : '',
                formatDate(c.createdAt),
                formatDate(c.updatedAt)
            ].join(',');
        });

        var csv  = headers.join(',') + '\n' + rows.join('\n');
        var blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        var url  = URL.createObjectURL(blob);
        var link = document.createElement('a');
        link.href     = url;
        link.download = 'EcoClean_Report_' + new Date().toISOString().slice(0, 10) + '.csv';
        link.click();
        URL.revokeObjectURL(url);

        showToast('CSV exported successfully!', 'success');
    });

    // Print
    document.getElementById('printReportBtn').addEventListener('click', function () {
        window.print();
    });
}

/* ==================== TOAST NOTIFICATIONS ==================== */

function showToast(message, type) {
    var toast     = document.getElementById('toast');
    var toastIcon = document.getElementById('toastIcon');
    var toastMsg  = document.getElementById('toastMessage');

    toastMsg.textContent  = message;
    toastIcon.textContent = type === 'error' ? '❌' : '✅';

    toast.classList.remove('error');
    if (type === 'error') toast.classList.add('error');

    toast.classList.add('show');
    setTimeout(function () { toast.classList.remove('show'); }, 3500);
}

/* ==================== HELPER FUNCTIONS ==================== */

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
    if (days === 1) return '1 day ago';
    if (days < 30)  return days + ' days ago';
    return formatDate(dateStr);
}

function formatDate(dateStr) {
    var d = new Date(dateStr);
    var day   = d.getDate().toString().padStart(2, '0');
    var month = (d.getMonth() + 1).toString().padStart(2, '0');
    var year  = d.getFullYear();
    return day + '/' + month + '/' + year;
}

function truncateText(text, len) {
    return text.length > len ? text.substring(0, len) + '...' : text;
}

function escapeHtml(str) {
    var div       = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}
