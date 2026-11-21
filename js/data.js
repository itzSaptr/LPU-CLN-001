/* ============================================================
   data.js — Storage & Demo Data
   LPU EcoClean  |  CSE326  |  G12-EcoClean
   ============================================================ */

const STORAGE_KEY  = 'ecoclean_complaints';
const COUNTER_KEY  = 'ecoclean_counter';

/* ---------- Demo Complaints ---------- */
const DEMO_COMPLAINTS = [
    {
        id:              'LPU-CLN-101',
        studentName:     'Rahul Sharma',
        regNumber:       '12610501',
        category:        'Restrooms',
        priority:        'High',
        location:        'Block 34',
        floor:           '2nd',
        roomArea:        'Near Room 205',
        description:     'The restroom on the 2nd floor of Block 34 has not been cleaned since morning. The floor is wet and slippery, and there is no soap in the dispensers. Needs immediate attention.',
        image:           null,
        anonymous:       false,
        status:          'Pending',
        upvotes:         14,
        assignedTo:      '',
        resolutionNotes: '',
        createdAt:       '2026-11-10T09:30:00',
        updatedAt:       '2026-11-10T09:30:00'
    },
    {
        id:              'LPU-CLN-102',
        studentName:     'Priya Mehta',
        regNumber:       '12610678',
        category:        'Waste Bin Overflow',
        priority:        'Urgent',
        location:        'Cafeteria',
        floor:           'Ground',
        roomArea:        'Main Entrance Area',
        description:     'Waste bins near the cafeteria entrance are overflowing since yesterday. The garbage is spilling out and creating a foul smell. Students are forced to put trash on the ground.',
        image:           null,
        anonymous:       false,
        status:          'In Progress',
        upvotes:         22,
        assignedTo:      'Ravi Kumar',
        resolutionNotes: 'Cleaning staff dispatched. Larger bins requested.',
        createdAt:       '2026-11-09T14:15:00',
        updatedAt:       '2026-11-11T10:00:00'
    },
    {
        id:              'LPU-CLN-103',
        studentName:     'Ankit Verma',
        regNumber:       '12610890',
        category:        'Classrooms/Labs',
        priority:        'Medium',
        location:        'Block 36',
        floor:           '3rd',
        roomArea:        'Lab 302',
        description:     'Computer Lab 302 in Block 36 has dusty monitors and keyboards. The floor hasn\'t been mopped in days. Students with allergies are finding it difficult to sit through lectures.',
        image:           null,
        anonymous:       false,
        status:          'Resolved',
        upvotes:         8,
        assignedTo:      'Suresh Singh',
        resolutionNotes: 'Deep cleaning completed on 11th November. Weekly schedule updated.',
        createdAt:       '2026-11-08T11:45:00',
        updatedAt:       '2026-11-11T16:30:00'
    },
    {
        id:              'LPU-CLN-104',
        studentName:     'Anonymous',
        regNumber:       'N/A',
        category:        'Hostel Corridors',
        priority:        'High',
        location:        'BH-2',
        floor:           '4th',
        roomArea:        'Corridor near Room 410',
        description:     'The corridor on the 4th floor of BH-2 has a persistent bad odour. There seems to be a blocked drain near the bathroom area. Other students on the floor are also complaining.',
        image:           null,
        anonymous:       true,
        status:          'Pending',
        upvotes:         19,
        assignedTo:      '',
        resolutionNotes: '',
        createdAt:       '2026-11-11T20:10:00',
        updatedAt:       '2026-11-11T20:10:00'
    },
    {
        id:              'LPU-CLN-105',
        studentName:     'Sneha Reddy',
        regNumber:       '12611002',
        category:        'Food Courts/Kiosks',
        priority:        'Medium',
        location:        'Uni Mall',
        floor:           'Ground',
        roomArea:        'Food Court Seating Area',
        description:     'Tables and chairs in the Uni Mall food court are sticky and have leftover food debris. The area is not being cleaned properly between peak meal hours.',
        image:           null,
        anonymous:       false,
        status:          'In Progress',
        upvotes:         11,
        assignedTo:      'Pooja Devi',
        resolutionNotes: 'Additional cleaning staff assigned during lunch hours.',
        createdAt:       '2026-11-12T13:00:00',
        updatedAt:       '2026-11-13T09:20:00'
    },
    {
        id:              'LPU-CLN-106',
        studentName:     'Karan Singh',
        regNumber:       '12610345',
        category:        'Water Coolers',
        priority:        'Low',
        location:        'Central Library',
        floor:           '1st',
        roomArea:        'Near Reading Hall B',
        description:     'The water cooler near Reading Hall B on the 1st floor has water stains and dirt around the spout area. It needs a thorough wipe-down and sanitisation.',
        image:           null,
        anonymous:       false,
        status:          'Resolved',
        upvotes:         5,
        assignedTo:      'Amit Pal',
        resolutionNotes: 'Water cooler area cleaned and sanitised. Added to daily checklist.',
        createdAt:       '2026-11-07T16:30:00',
        updatedAt:       '2026-11-09T11:00:00'
    }
];

/* ---------- Initialise Storage ---------- */
function initializeStorage() {
    if (!localStorage.getItem(STORAGE_KEY)) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(DEMO_COMPLAINTS));
        localStorage.setItem(COUNTER_KEY, '107');
    }
}

/* ---------- CRUD Operations ---------- */

/** Get every complaint from storage */
function getAllComplaints() {
    var data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
}

/** Save the full array back to storage */
function saveAllComplaints(complaints) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(complaints));
}

/** Find a single complaint by its ticket id */
function getComplaintById(id) {
    var complaints = getAllComplaints();
    return complaints.find(function (c) { return c.id === id; }) || null;
}

/** Generate the next sequential ticket id */
function getNextTicketId() {
    var counter = parseInt(localStorage.getItem(COUNTER_KEY) || '107', 10);
    var ticketId = 'LPU-CLN-' + counter;
    localStorage.setItem(COUNTER_KEY, String(counter + 1));
    return ticketId;
}

/** Add a new complaint and return it */
function addComplaint(data) {
    var complaints = getAllComplaints();
    var now = new Date().toISOString();
    var complaint = {
        id:              getNextTicketId(),
        studentName:     data.studentName,
        regNumber:       data.regNumber,
        category:        data.category,
        priority:        data.priority,
        location:        data.location,
        floor:           data.floor,
        roomArea:        data.roomArea,
        description:     data.description,
        image:           data.image || null,
        anonymous:       data.anonymous || false,
        status:          'Pending',
        upvotes:         0,
        assignedTo:      '',
        resolutionNotes: '',
        createdAt:       now,
        updatedAt:       now
    };
    complaints.unshift(complaint);          // newest first
    saveAllComplaints(complaints);
    return complaint;
}

/** Update fields on an existing complaint */
function updateComplaint(id, updates) {
    var complaints = getAllComplaints();
    var index = complaints.findIndex(function (c) { return c.id === id; });
    if (index === -1) return null;

    for (var key in updates) {
        if (updates.hasOwnProperty(key)) {
            complaints[index][key] = updates[key];
        }
    }
    complaints[index].updatedAt = new Date().toISOString();
    saveAllComplaints(complaints);
    return complaints[index];
}

/** Increment or toggle the vote counter for a complaint */
function upvoteComplaint(id) {
    var complaints = getAllComplaints();
    var complaint  = complaints.find(function (c) { return c.id === id; });
    if (!complaint) return 0;

    complaint.upvotes = (complaint.upvotes || 0) + 1;
    saveAllComplaints(complaints);
    return complaint.upvotes;
}

/** Controlled single-vote toggle (prevents spamming) */
function toggleVoteComplaint(id, currentlyVoted) {
    var complaints = getAllComplaints();
    var complaint  = complaints.find(function (c) { return c.id === id; });
    if (!complaint) return { count: 0, voted: false };

    if (currentlyVoted) {
        complaint.upvotes = Math.max(0, (complaint.upvotes || 0) - 1);
    } else {
        complaint.upvotes = (complaint.upvotes || 0) + 1;
    }
    saveAllComplaints(complaints);
    return { count: complaint.upvotes, voted: !currentlyVoted };
}

/** Compute summary statistics for the dashboard */
function getStats() {
    var complaints = getAllComplaints();
    return {
        total:      complaints.length,
        pending:    complaints.filter(function (c) { return c.status === 'Pending'; }).length,
        inProgress: complaints.filter(function (c) { return c.status === 'In Progress'; }).length,
        resolved:   complaints.filter(function (c) { return c.status === 'Resolved'; }).length,
        urgent:     complaints.filter(function (c) { return c.priority === 'Urgent'; }).length
    };
}
