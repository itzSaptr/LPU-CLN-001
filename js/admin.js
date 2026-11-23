/* ============================================================
   admin.js — Admin Dashboard Logic with Login
   LPU EcoClean  |  CSE326  |  G12-EcoClean
   ============================================================ */

/* ---------- Admin Credentials ---------- */
var ADMIN_CREDENTIALS = {
    username: 'admin',
    password: 'ecoclean2026'
};

var SESSION_KEY = 'ecoclean_admin_session';

/* ==================== INIT ==================== */

document.addEventListener('DOMContentLoaded', function () {
    initializeStorage();

    if (isLoggedIn()) {
        showDashboard();
    } else {
        showLogin();
    }

    setupLoginForm();
    setupLogout();
});

/* ==================== AUTHENTICATION ==================== */

function isLoggedIn() {
    var session = sessionStorage.getItem(SESSION_KEY);
    return session === 'authenticated';
}

function loginAdmin(username, password) {
    if (username === ADMIN_CREDENTIALS.username &&
        password === ADMIN_CREDENTIALS.password) {
        sessionStorage.setItem(SESSION_KEY, 'authenticated');
        return true;
    }
    return false;
}

function logoutAdmin() {
    sessionStorage.removeItem(SESSION_KEY);
    showLogin();
}

/* ---------- Login Form ---------- */

function setupLoginForm() {
    var form = document.getElementById('loginForm');

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        var username = document.getElementById('loginUsername').value.trim();
        var password = document.getElementById('loginPassword').value;

        document.getElementById('loginUserError').textContent = '';
        document.getElementById('loginPassError').textContent = '';
        document.getElementById('loginError').textContent = '';

        var valid = true;

        if (!username) {
            document.getElementById('loginUserError').textContent = 'Staff ID or Username is required';
            document.getElementById('loginUsername').classList.add('invalid');
            valid = false;
        } else {
            document.getElementById('loginUsername').classList.remove('invalid');
        }

        if (!password) {
            document.getElementById('loginPassError').textContent = 'Password is required';
            document.getElementById('loginPassword').classList.add('invalid');
            valid = false;
        } else {
            document.getElementById('loginPassword').classList.remove('invalid');
        }

        if (!valid) return;

        if (loginAdmin(username, password)) {
            showDashboard();
            showToast('Authenticated as Sanitation Lead', 'success');
        } else {
            document.getElementById('loginError').textContent = 'Invalid credentials. Use admin / ecoclean2026';
            document.getElementById('loginPassword').value = '';
            document.getElementById('loginPassword').classList.add('invalid');
        }
    });

    // Toggle password visibility
    var toggleBtn = document.getElementById('togglePassword');
    if (toggleBtn) {
        toggleBtn.addEventListener('click', function () {
            var passField = document.getElementById('loginPassword');
            var eyeOpen = toggleBtn.querySelector('.eye-open');
            var eyeClosed = toggleBtn.querySelector('.eye-closed');

            if (passField.type === 'password') {
                passField.type = 'text';
                eyeOpen.style.display = 'none';
                eyeClosed.style.display = 'block';
            } else {
                passField.type = 'password';
                eyeOpen.style.display = 'block';
                eyeClosed.style.display = 'none';
            }
        });
    }
}

function setupLogout() {
    var logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function () {
            logoutAdmin();
            showToast('Session terminated', 'success');
        });
    }
}

/* ---------- Show / Hide Views ---------- */

function showLogin() {
    document.getElementById('loginOverlay').style.display = 'flex';
    document.getElementById('adminHeader').style.display  = 'none';
    document.getElementById('adminMain').style.display    = 'none';
    document.getElementById('adminFooter').style.display  = 'none';
}

function showDashboard() {
    document.getElementById('loginOverlay').style.display = 'none';
    document.getElementById('adminHeader').style.display  = '';
    document.getElementById('adminMain').style.display    = '';
    document.getElementById('adminFooter').style.display  = '';

    setupAdminFilters();
    setupModals();
    setupExport();
    renderAdminDashboard();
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
    if (!el) return;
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

/* ---------- Admin Filters ---------- */

var filtersInitialized = false;

function setupAdminFilters() {
    if (filtersInitialized) return;
    filtersInitialized = true;

    var ids = ['adminFilterBlock', 'adminFilterCategory', 'adminFilterPriority', 'adminFilterStatus'];
    ids.forEach(function (id) {
        var el = document.getElementById(id);
        if (el) {
            el.addEventListener('change', renderAdminList);
        }
    });

    var clearBtn = document.getElementById('clearFiltersBtn');
    if (clearBtn) {
        clearBtn.addEventListener('click', function () {
            ids.forEach(function (id) {
                var el = document.getElementById(id);
                if (el) el.value = '';
            });
            renderAdminList();
        });
    }
}

/* ---------- Admin List ---------- */

function renderAdminList() {
    var complaints = getAllComplaints();

    var block    = document.getElementById('adminFilterBlock').value;
    var category = document.getElementById('adminFilterCategory').value;
    var priority = document.getElementById('adminFilterPriority').value;
    var status   = document.getElementById('adminFilterStatus').value;

    if (block)    complaints = complaints.filter(function (c) { return c.location === block; });
    if (category) complaints = complaints.filter(function (c) { return c.category === category; });
    if (priority) complaints = complaints.filter(function (c) { return c.priority === priority; });
    if (status)   complaints = complaints.filter(function (c) { return c.status   === status; });

    complaints.sort(function (a, b) {
        return new Date(b.createdAt) - new Date(a.createdAt);
    });

    var container = document.getElementById('adminList');

    if (complaints.length === 0) {
        container.innerHTML =
            '<div class="empty-state">' +
                '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">' +
                    '<circle cx="12" cy="12" r="10"/>' +
                    '<line x1="8" y1="12" x2="16" y2="12"/>' +
                '</svg>' +
                '<p>No incident records correspond to applied filter parameters</p>' +
            '</div>';
        return;
    }

    var html = '';
    complaints.forEach(function (c) {
        var priorityDotClass = 'dot-' + c.priority.toLowerCase();

        html +=
            '<div class="admin-row">' +
                '<span class="ticket-tag">' + c.id + '</span>' +
                '<div class="admin-row-info">' +
                    '<h4>' + c.category + ' &bull; ' + c.location + '</h4>' +
                    '<p>' + truncateText(c.description, 75) + '</p>' +
                '</div>' +
                '<span class="badge ' + getPriorityBadgeClass(c.priority) + '">' +
                    '<span class="p-dot ' + priorityDotClass + '"></span>' + c.priority +
                '</span>' +
                '<span class="badge ' + getStatusBadgeClass(c.status) + '">' + c.status + '</span>' +
                '<span class="admin-row-date">' + formatDate(c.createdAt) + '</span>' +
                '<button class="btn-action" data-id="' + c.id + '" type="button">Review</button>' +
            '</div>';
    });

    container.innerHTML = html;

    container.querySelectorAll('.btn-action').forEach(function (btn) {
        btn.addEventListener('click', function () {
            openActionModal(btn.getAttribute('data-id'));
        });
    });
}

/* ==================== MODALS ==================== */

var currentEditId     = null;
var modalsInitialized = false;

function setupModals() {
    if (modalsInitialized) return;
    modalsInitialized = true;

    var closeBtn = document.getElementById('closeActionModal');
    if (closeBtn) {
        closeBtn.addEventListener('click', function () {
            document.getElementById('actionModal').classList.remove('active');
        });
    }

    var modalOverlay = document.getElementById('actionModal');
    if (modalOverlay) {
        modalOverlay.addEventListener('click', function (e) {
            if (e.target === modalOverlay) {
                modalOverlay.classList.remove('active');
            }
        });
    }

    var saveBtn = document.getElementById('saveStatusBtn');
    if (saveBtn) {
        saveBtn.addEventListener('click', function () {
            if (!currentEditId) return;

            var updates = {
                status:          document.getElementById('updateStatus').value,
                assignedTo:      document.getElementById('assignStaff').value.trim(),
                resolutionNotes: document.getElementById('resolutionNotes').value.trim()
            };

            updateComplaint(currentEditId, updates);
            document.getElementById('actionModal').classList.remove('active');
            showToast('Ticket ' + currentEditId + ' committed successfully', 'success');
            renderAdminDashboard();
        });
    }
}

function openActionModal(id) {
    currentEditId = id;
    var complaint = getComplaintById(id);
    if (!complaint) return;

    var detail = document.getElementById('complaintDetail');
    detail.innerHTML =
        '<p><strong>Ticket ID:</strong> <code>' + complaint.id + '</code> &nbsp;&bull;&nbsp; <strong>Date:</strong> ' + formatDate(complaint.createdAt) + '</p>' +
        '<p><strong>Classification:</strong> ' + complaint.category + ' &nbsp;&bull;&nbsp; <strong>Severity:</strong> ' + complaint.priority + '</p>' +
        '<p><strong>Campus Location:</strong> ' + complaint.location +
            (complaint.floor ? ', Level ' + complaint.floor : '') +
            (complaint.roomArea ? ', Area: ' + complaint.roomArea : '') + '</p>' +
        '<p><strong>Reporter:</strong> ' + (complaint.anonymous ? 'Anonymous Member' : complaint.studentName) + '</p>' +
        '<p><strong>Description:</strong> ' + escapeHtml(complaint.description) + '</p>';

    document.getElementById('updateStatus').value    = complaint.status;
    document.getElementById('assignStaff').value      = complaint.assignedTo || '';
    document.getElementById('resolutionNotes').value  = complaint.resolutionNotes || '';

    document.getElementById('actionModal').classList.add('active');
}

/* ==================== CHARTS (Risograph Ink Styling) ==================== */

function renderCharts() {
    var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    var barColor1 = isDark ? '#38A169' : '#1E6E49';
    var barColor2 = isDark ? '#4D93D6' : '#235687';
    renderBarChart('categoryChart', getCountsByKey('category'), barColor1);
    renderBarChart('locationChart', getCountsByKey('location'), barColor2);
}

function getCountsByKey(key) {
    var complaints = getAllComplaints();
    var counts     = {};

    complaints.forEach(function (c) {
        var val = c[key];
        counts[val] = (counts[val] || 0) + 1;
    });

    var sorted = Object.entries(counts).sort(function (a, b) { return b[1] - a[1]; });
    var labels = sorted.map(function (e) { return e[0]; });
    var values = sorted.map(function (e) { return e[1]; });
    return { labels: labels, values: values };
}

function renderBarChart(canvasId, data, color) {
    var canvas = document.getElementById(canvasId);
    if (!canvas) return;
    var ctx    = canvas.getContext('2d');

    var dpr = window.devicePixelRatio || 1;
    var displayWidth  = 400;
    var displayHeight = 260;
    if (canvas.parentElement && canvas.parentElement.clientWidth) {
        displayWidth = Math.min(canvas.parentElement.clientWidth, 600);
    }
    canvas.width  = displayWidth * dpr;
    canvas.height = displayHeight * dpr;
    canvas.style.width  = displayWidth + 'px';
    canvas.style.height = displayHeight + 'px';

    ctx.save();
    ctx.scale(dpr, dpr);
    var width  = displayWidth;
    var height = displayHeight;

    var isDark = document.documentElement.getAttribute('data-theme') === 'dark';

    ctx.clearRect(0, 0, width, height);

    if (!data.labels.length) {
        ctx.fillStyle = isDark ? '#D8D4CA' : '#3D3830';
        ctx.font      = '12px ui-monospace, "SF Mono", Menlo, monospace';
        ctx.textAlign = 'center';
        ctx.fillText('NO DATA REGISTERED', width / 2, height / 2);
        ctx.restore();
        return;
    }

    var padding      = 54;
    var barAreaWidth  = width - padding * 2;
    var barAreaH      = height - padding - 36;
    var maxVal        = Math.max.apply(null, data.values) || 1;
    var barWidth      = Math.min(36, (barAreaWidth / data.labels.length) - 10);
    var gap           = (barAreaWidth - barWidth * data.labels.length) / (data.labels.length + 1);

    // Draw grid lines
    ctx.strokeStyle = isDark ? 'rgba(244, 241, 234, 0.15)' : 'rgba(26, 23, 21, 0.12)';
    ctx.lineWidth   = 1;
    ctx.setLineDash([3, 3]);

    for (var i = 0; i <= 4; i++) {
        var y = padding + (barAreaH / 4) * i;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();

        var val = Math.round(maxVal - (maxVal / 4) * i);
        ctx.fillStyle = isDark ? '#D8D4CA' : '#5C564C';
        ctx.font      = '11px ui-monospace, "SF Mono", Menlo, monospace';
        ctx.textAlign = 'right';
        ctx.fillText(val, padding - 8, y + 4);
    }
    ctx.setLineDash([]);

    // Draw Bars with tactile print offset border
    data.labels.forEach(function (label, idx) {
        var barH = (data.values[idx] / maxVal) * barAreaH;
        var x    = padding + gap + idx * (barWidth + gap);
        var y    = padding + barAreaH - barH;

        // Shadow offset
        ctx.fillStyle = isDark ? '#000000' : '#1A1715';
        ctx.fillRect(x + 2, y + 2, barWidth, barH);

        // Main colored bar
        ctx.fillStyle = color;
        ctx.fillRect(x, y, barWidth, barH);

        // Top cap line
        ctx.strokeStyle = isDark ? '#ECE8DD' : '#1A1715';
        ctx.lineWidth   = 1.5;
        ctx.strokeRect(x, y, barWidth, barH);

        // Value label
        ctx.fillStyle = isDark ? '#F4F1EA' : '#1A1715';
        ctx.font      = 'bold 11px ui-monospace, "SF Mono", Menlo, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(data.values[idx], x + barWidth / 2, y - 6);

        // X-axis label
        ctx.fillStyle = isDark ? '#D8D4CA' : '#3D3830';
        ctx.font      = '11px ui-monospace, "SF Mono", Menlo, monospace';
        ctx.textAlign = 'center';
        var shortLabel = label.length > 10 ? label.substring(0, 9) + '…' : label;
        ctx.fillText(shortLabel, x + barWidth / 2, height - 12);
    });

    ctx.restore();
}

/* ==================== EXPORT ==================== */

var exportInitialized = false;

function setupExport() {
    if (exportInitialized) return;
    exportInitialized = true;

    var exportBtn = document.getElementById('exportCSVBtn');
    if (exportBtn) {
        exportBtn.addEventListener('click', function () {
            var complaints = getAllComplaints();
            if (!complaints.length) {
                showToast('No records available for export', 'error');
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
            link.download = 'LPU_EcoClean_Manifest_' + new Date().toISOString().slice(0, 10) + '.csv';
            link.click();
            URL.revokeObjectURL(url);

            showToast('CSV Manifest exported successfully', 'success');
        });
    }

    var printBtn = document.getElementById('printReportBtn');
    if (printBtn) {
        printBtn.addEventListener('click', function () {
            window.print();
        });
    }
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
    var div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}
