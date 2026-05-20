// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

const Utils = {
  /**
   * Calculate network days (business days) between two dates
   * Excludes weekends and optionally holidays
   */
  calculateNetworkDays(startDate, endDate, holidays = []) {
    if (!startDate || !endDate) return 0;
    
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    if (start > end) return 0;
    
    let count = 0;
    const current = new Date(start);
    
    while (current <= end) {
      const dayOfWeek = current.getDay();
      const dateString = current.toISOString().split('T')[0];
      
      // Check if it's a weekday (Monday-Friday) and not a holiday
      if (dayOfWeek !== 0 && dayOfWeek !== 6 && !holidays.includes(dateString)) {
        count++;
      }
      
      current.setDate(current.getDate() + 1);
    }
    
    return count;
  },

  /**
   * Get color class based on network days
   */
  getNetworkDaysClass(days) {
    if (days <= 7) return 'network-days-green';
    if (days <= 14) return 'network-days-amber';
    return 'network-days-red';
  },

  /**
   * Convert days to weeks and days format
   */
  convertToWeeksAndDays(days) {
    const weeks = Math.floor(days / 5); // Assuming 5 working days per week
    const remainingDays = days % 5;
    return `${weeks}w ${remainingDays}d`;
  },

  /**
   * Format date to ISO string (YYYY-MM-DD)
   */
  formatDate(date) {
    if (!date) return '';
    const d = new Date(date);
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${month}-${day}`;
  }
};

// ============================================================================
// STATE MANAGEMENT
// ============================================================================

const State = {
  // Core user session
  currentUser: null,
  currentUserArea: null,
  
  // User database
  users: [
    { username: 'manager1', password: 'Manager123', role: 'Manager', area: 'Manager', name: 'Manager', email: 'manager1@example.com', status: 'Active' },
    { username: 'hrstaff', password: 'HR123', role: 'Staff', area: 'HR', name: 'HR Staff', email: 'hrstaff@example.com', status: 'Active' },
    { username: 'scmstaff', password: 'SCM123', role: 'Staff', area: 'SCM', name: 'SCM Staff', email: 'scmstaff@example.com', status: 'Active' }
  ],
  
  // HR Data
  leaveRequests: [],
  tasks: [],
  hrConditions: [
    { no: 1, fullName: 'Thabo Nkosi', lastName: 'Nkosi', init: 'T.N.', persal: 'PER001', idNumber: '8501015001081', queryType: 'Salary Query', dateLodged: '2025-01-15', status: 'Resolved', statusHistory: ['Pending'], salaryScale: 'SL8', notch: 3, leaveBal: 12, serviceYrs: 5, department: 'Human Resources', dateResolved: '2025-01-20', remarks: 'Resolved via HR circulars' },
    { no: 2, fullName: 'Nomsa Dlamini', lastName: 'Dlamini', init: 'N.D.', persal: 'PER002', idNumber: '9003026002082', queryType: 'Leave Days Query', dateLodged: '2025-02-01', status: 'Pending', statusHistory: [], salaryScale: 'SL6', notch: 1, leaveBal: 8, serviceYrs: 3, department: 'Human Resources', dateResolved: '', remarks: 'Awaiting payroll confirmation' }
  ],
  hrPensions: [
    { no: 1, fullName: 'Lindiwe Mokoena', lastName: 'Mokoena', init: 'L.M.', persal: 'PER010', idNumber: '7005061001081', caseType: 'Normal Retirement', exitDate: '2024-12-31', pensionFund: 'GEPF', memberNo: 'GEP123456', serviceYrs: 30, pensionAmount: 'R850,000', status: 'Completed', remarks: 'Full pension paid — GEPF ref GEP2024-001' },
    { no: 2, fullName: 'Jacob Pretorius', lastName: 'Pretorius', init: 'J.P.', persal: 'PER011', idNumber: '6210272002082', caseType: 'Resignation', exitDate: '2025-01-15', pensionFund: 'GEPF', memberNo: 'GEP234567', serviceYrs: 18, pensionAmount: 'R320,000', status: 'Submitted to GEPF', remarks: 'Awaiting GEPF payment schedule' }
  ],
  
  // Exit Management Data
  exitCases: [],
  // Notifications
  notifications: [],
  
  // SCM Data
  suppliers: [],
  supplierHistory: [],
  auditTrail: []
};

// ============================================================================
// DOM REFERENCES
// ============================================================================

const DOM = {
  init() {
    this.loginPanel = document.getElementById('login-panel');
    this.mainPanel = document.getElementById('main-panel');
    
    this.loginForm = document.getElementById('login-form');
    this.loginUser = document.getElementById('login-user');
    this.loginPass = document.getElementById('login-pass');
    this.loginArea = document.getElementById('login-area');
    this.togglePassword = document.getElementById('toggle-password');
    this.loginSubmit = document.getElementById('login-submit');
    this.loginError = document.getElementById('login-error');
    
    this.userRole = document.getElementById('user-role');
    this.userName = document.getElementById('user-name');
    this.logoutBtn = document.getElementById('logout-btn');
    this.resetPasswordBtn = document.getElementById('reset-password-btn');
    this.notifBtn = document.getElementById('notif-btn');
    this.notifCount = document.getElementById('notif-count');
    
    this.tabButtons = document.querySelectorAll('.tab-btn');
    this.tabs = document.querySelectorAll('.tab');
    
    this.leaveForm = document.getElementById('leave-form');
    this.leaveRecords = document.getElementById('leave-records');
    
    this.taskForm = document.getElementById('task-form');
    this.taskList = document.getElementById('task-list');
    this.scmTaskList = document.getElementById('scm-task-list');
    this.scmTaskForm = document.getElementById('scm-task-form');
    
    this.supplierForm = document.getElementById('supplier-form');
    this.supplierList = document.getElementById('supplier-list');
    this.rfqSelectionSummary = document.getElementById('rfq-selection-summary');
    this.rfqSendTo = document.getElementById('rfq-send-to');
    this.managerEmail = document.getElementById('manager-email');
    this.sendRfqBtn = document.getElementById('send-rfq');
    this.emailPreview = document.getElementById('email-preview');
    
    this.internalAccountForm = document.getElementById('internal-account-form');
    this.internalAccountList = document.getElementById('internal-account-list');
    this.staffProfileStatus = document.getElementById('staff-profile-status');
    this.staffEmail = document.getElementById('staff-email');
    this.staffDepartment = document.getElementById('staff-department');
    this.staffProfileUpdate = document.getElementById('staff-profile-update');
    
    this.hrRecordCount = document.getElementById('hr-record-count');
    this.scmRecordCount = document.getElementById('scm-record-count');
    this.exportAllData = document.getElementById('export-all-data');
    this.clearData = document.getElementById('clear-data');
    
    this.notification = document.getElementById('ui-notification');
    this.modal = document.getElementById('modal');
    this.modalBody = document.getElementById('modal-body');
    this.modalClose = document.getElementById('modal-close');
    
    // Exit Management
    this.exitAssignBtn = document.getElementById('exit-assign-btn');
    this.exitLecturerName = document.getElementById('exit-lecturer-name');
    this.exitLecturerSurname = document.getElementById('exit-lecturer-surname');
    this.exitPersalNo = document.getElementById('exit-persal-no');
    this.exitIdNumber = document.getElementById('exit-id-number');
    this.exitType = document.getElementById('exit-type');
    this.exitDateApplicationReceived = document.getElementById('exit-date-application-received');
    this.exitTerminationDate = document.getElementById('exit-termination-date');
    this.exitDateTermPersal = document.getElementById('exit-date-term-persal');
    this.exitAssignedTo = document.getElementById('exit-assigned-to');
    this.exitDateAllocated = document.getElementById('exit-date-allocated');
    this.exitTable1Body = document.getElementById('exit-table-1-body');
    this.exitTable2Body = document.getElementById('exit-table-2-body');
    this.uploadDocsModal = document.getElementById('upload-docs-modal');
    this.uploadModalName = document.getElementById('upload-modal-name');
    this.exitDocList = document.getElementById('exit-doc-list');
    this.exitUploadSave = document.getElementById('exit-upload-save');
    this.exitUploadCancel = document.getElementById('exit-upload-cancel');
  }
};

// ============================================================================
// STORAGE
// ============================================================================

const Storage = {
  save() {
    localStorage.setItem('hrscm-state', JSON.stringify(State));
  },
  
  load() {
    const stored = localStorage.getItem('hrscm-state');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        Object.assign(State, parsed);
        State.users = (State.users || []).map(u => ({
          ...u,
          username: u.username || u.email || '',
          email: u.email || u.username || '',
          status: u.status || 'Active'
        }));
        State.suppliers = (State.suppliers || []).map(s => ({
          ...s,
          rfqSent: s.rfqSent || 0,
          responses: s.responses || 0,
          awards: s.awards || 0,
          attachments: s.attachments || [],
          selected: Boolean(s.selected),
          status: s.status || 'Active'
        }));
        State.exitCases = (State.exitCases || []).map(c => ({
          ...c,
          lecturerIdNumber: c.lecturerIdNumber || '',
          table2: {
            status: 'Pending',
            ...c.table2
          },
          attachments: c.attachments || {}
        }));
        State.notifications = State.notifications || [];
      } catch (e) {
        console.error('Failed to load state:', e);
      }
    }
  },
  
  clear() {
    localStorage.removeItem('hrscm-state');
  }
};

const Audit = {
  log(action, target, details = '') {
    const entry = {
      timestamp: new Date().toLocaleString(),
      user: State.currentUser?.username || 'system',
      role: State.currentUser?.role || 'system',
      action,
      target,
      details: typeof details === 'string' ? details : JSON.stringify(details)
    };
    State.auditTrail = State.auditTrail || [];
    State.auditTrail.unshift(entry);
    Storage.save();
    if (typeof Render !== 'undefined' && Render.renderAuditTrail) {
      Render.renderAuditTrail();
    }
  }
};

// ============================================================================
// AUTH & SESSION
// ============================================================================

const Auth = {
  isLoggedIn() {
    return State.currentUser !== null;
  },

  getUser(username, password) {
    const normalizedUsername = username.trim().toLowerCase();
    return State.users.find(u => {
      const candidate = u.username.toLowerCase() === normalizedUsername || (u.email && u.email.toLowerCase() === normalizedUsername);
      return candidate && u.password === password;
    });
  },

  login(username, password, area) {
    const user = this.getUser(username, password);
    if (!user) {
      return { success: false, error: 'Invalid username or password.' };
    }

    if (user.status && user.status !== 'Active') {
      return { success: false, error: `Account is ${user.status}. Please contact your manager.` };
    }

    if (user.role === 'Staff') {
      if (!user.area) {
        user.area = area;
        Storage.save();
      }
      if (user.area !== area) {
        return { success: false, error: `Staff users must log in through their assigned area: ${user.area}.` };
      }
    }

    if (user.role === 'Manager' && area !== 'Manager') {
      return { success: false, error: 'Manager users must select the Manager area.' };
    }

    State.currentUser = user;
    State.currentUserArea = area;
    Storage.save();
    return { success: true };
  },

  logout() {
    State.currentUser = null;
    State.currentUserArea = null;
    Storage.save();
  }
};

// ============================================================================
// UI - PANELS & VISIBILITY
// ============================================================================

const UI = {
  showLogin() {
    DOM.loginPanel.classList.remove('hidden');
    DOM.mainPanel.classList.add('hidden');
    document.body.className = '';
    if (DOM.loginError) DOM.loginError.textContent = '';
    if (DOM.loginPass) DOM.loginPass.value = '';
  },
  
  showMain() {
    DOM.mainPanel.classList.remove('hidden');
    DOM.loginPanel.classList.add('hidden');
    this.updateRoleClass();
    this.updateUserDisplay();
    this.updateTabVisibility();
  },
  
  updateRoleClass() {
    if (!State.currentUser) return;
    document.body.className = State.currentUser.role.toLowerCase();
  },
  
  updateUserDisplay() {
    if (!State.currentUser) return;
    DOM.userRole.textContent = State.currentUser.role;
    DOM.userName.textContent = State.currentUser.name;
    if (DOM.managerEmail) {
      DOM.managerEmail.value = this.getCurrentUserEmail();
    }
    if (DOM.resetPasswordBtn) {
      DOM.resetPasswordBtn.style.display = State.currentUser?.role === 'Staff' ? 'inline-flex' : 'none';
    }
  },

  getCurrentUserEmail() {
    if (!State.currentUser) return '';
    if (State.currentUser.email) return State.currentUser.email;
    const username = State.currentUser.username || 'user';
    return `${username.toLowerCase()}@example.com`;
  },
  
  switchTab(tabId) {
    DOM.tabButtons.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tabId);
    });
    DOM.tabs.forEach(tab => {
      tab.classList.toggle('hidden', tab.id !== tabId);
    });
  },
  
  updateTabVisibility() {
    if (!State.currentUser) return;
    
    const isStaff = State.currentUser.role === 'Staff';
    const isManager = State.currentUser.role === 'Manager';
    const area = State.currentUserArea || State.currentUser.area || 'HR';
    
    DOM.tabButtons.forEach(btn => {
      const tabId = btn.dataset.tab;
      let shouldShow = false;
      
      if (isStaff) {
        if (tabId === 'hr-tab' && area === 'HR') shouldShow = true;
        if (tabId === 'scm-tab' && area === 'SCM') shouldShow = true;
        if (tabId === 'internal-tab') shouldShow = true;
      } else if (isManager) {
        shouldShow = true;
      }
      
      btn.style.display = shouldShow ? 'flex' : 'none';
    });

    document.querySelectorAll('.manager-only').forEach(el => {
      el.style.display = isManager ? '' : 'none';
    });
    document.querySelectorAll('.staff-only').forEach(el => {
      el.style.display = isStaff ? '' : 'none';
    });
    
    // Switch to initial tab
    const initialTab = isStaff ? 'internal-tab' : 'hr-tab';
    this.switchTab(initialTab);
  },
  
  notify(message, type = 'info') {
    if (!DOM.notification) return;
    DOM.notification.textContent = message;
    DOM.notification.className = `notification ${type}`;
    DOM.notification.style.display = 'block';
    setTimeout(() => {
      DOM.notification.style.display = 'none';
    }, 3000);
  },

  openModal(content) {
    if (!DOM.modal || !DOM.modalBody) return;
    DOM.modalBody.innerHTML = content;
    DOM.modal.classList.remove('hidden');
  },

  closeModal() {
    if (!DOM.modal) return;
    DOM.modal.classList.add('hidden');
    if (DOM.modalBody) DOM.modalBody.innerHTML = '';
  }
};

// ============================================================================
// EVENT HANDLERS - LOGIN
// ============================================================================

const LoginHandlers = {
  init() {
    DOM.loginForm.addEventListener('submit', (e) => this.handleSubmit(e));
    DOM.togglePassword.addEventListener('click', () => this.togglePasswordVisibility());
    DOM.logoutBtn.addEventListener('click', () => this.handleLogout());
  },
  
  handleSubmit(e) {
    e.preventDefault();
    
    const username = DOM.loginUser.value.trim();
    const password = DOM.loginPass.value;
    const area = DOM.loginArea.value;
    
    // Reset error state first
    DOM.loginError.textContent = '';
    
    if (!username || !password) {
      DOM.loginError.textContent = 'Enter both username and password.';
      return;
    }
    
    if (!area) {
      DOM.loginError.textContent = 'Select a login area.';
      return;
    }
    
    const result = Auth.login(username, password, area);
    if (!result.success) {
      DOM.loginError.textContent = result.error;
      return;
    }
    
    DOM.loginUser.value = '';
    DOM.loginPass.value = '';
    
    UI.showMain();
    Render.renderAll();
  },
  
  togglePasswordVisibility() {
    const isHidden = DOM.loginPass.type === 'password';
    DOM.loginPass.type = isHidden ? 'text' : 'password';
    DOM.togglePassword.textContent = isHidden ? '🙈' : '👁';
  },
  
  handleLogout() {
    Auth.logout();
    UI.showLogin();
  }
};

// ============================================================================
// EVENT HANDLERS - TABS
// ============================================================================

const TabHandlers = {
  init() {
    DOM.tabButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        UI.switchTab(btn.dataset.tab);
      });
    });
  }
};

// ============================================================================
// RENDERING - HR & SCM
// ============================================================================

const Render = {
  renderAll() {
    this.renderLeaveRequests();
    this.renderTasks();
    this.renderHRRegisters();
    this.renderExitManagement();
    this.renderSuppliers();
    this.renderSuppliersTable();
    this.renderTaskAssignees();
    this.renderExitAssigneeDropdown();
    this.renderInternalDashboard();
    this.renderAuditTrail();
    this.renderNotifications();
  },
  
  renderLeaveRequests() {
    if (!DOM.leaveRecords) return;
    
    if (!State.leaveRequests.length) {
      DOM.leaveRecords.innerHTML = '<p>No leave requests recorded yet.</p>';
      return;
    }
    
    const html = State.leaveRequests.map((req, idx) => {
      const actions = State.currentUser?.role === 'Manager'
        ? `<button data-action="approve-leave" data-index="${idx}">Approve</button>
           <button data-action="decline-leave" data-index="${idx}">Decline</button>`
        : '';
      
      return `
        <div class="record-card">
          <strong>${req.employeeName} — ${req.leaveType}</strong>
          <span class="status-pill ${req.status.toLowerCase()}">${req.status}</span>
          <p>${req.email} | ${req.contactNumber}</p>
          <p>${req.startDate} to ${req.endDate}</p>
          <p>${req.reason || 'No reason'}</p>
          ${req.managerComment ? `<p><strong>Manager comment:</strong> ${req.managerComment}</p>` : ''}
          ${actions}
        </div>
      `;
    }).join('');
    
    DOM.leaveRecords.innerHTML = html;
  },
  
  renderTasks() {
    if (!DOM.taskList) return;
    
    if (!State.tasks.length) {
      DOM.taskList.innerHTML = '<p>No tasks created yet.</p>';
      DOM.scmTaskList.innerHTML = '<p>No tasks created yet.</p>';
      return;
    }
    
    const html = State.tasks.map((task, idx) => {
      const statusClass = task.status === 'Approved' ? 'approved' : 
                         task.status === 'Rejected' ? 'rejected' : 'pending';
      
      let actions = '';
      const isStaffAssignee = State.currentUser?.role === 'Staff' && 
                             task.status === 'Pending' && 
                             task.assignedTo.toLowerCase() === State.currentUser.name.toLowerCase();
      const isManagerReviewer = State.currentUser?.role === 'Manager' && task.status === 'Completed';
      
      if (isStaffAssignee) {
        actions += `<button data-action="mark-done" data-index="${idx}">Mark Done</button>`;
      }
      if (isManagerReviewer) {
        actions += `<button data-action="approve-task" data-index="${idx}">Approve</button>`;
        actions += `<button data-action="reject-task" data-index="${idx}">Reject</button>`;
      }
      
      const historyHtml = (task.history || []).map(h => 
        `<div style="margin-bottom:8px;"><strong>${h.sender}</strong> (${h.time})<br/>${h.message}</div>`
      ).join('');
      
      return `
        <div class="task-card">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
            <strong>${task.title}</strong>
            <span class="status-pill ${statusClass}">${task.status}</span>
          </div>
          <p>Assigned to: ${task.assignedTo}</p>
          <p>Due: ${task.dueDate || 'Not set'} | Category: ${task.category}</p>
          <p>Notes: ${task.managerNotes || 'No notes'}</p>
          <p>History:</p>
          <div>${historyHtml}</div>
          ${actions}
        </div>
      `;
    }).join('');
    
    DOM.taskList.innerHTML = html;
    DOM.scmTaskList.innerHTML = html;
  },
  
  renderHRRegisters() {
    this.renderConditionsTable();
    this.renderPensionsTable();
  },
  
  renderConditionsTable() {
    const activeTbody = document.getElementById('conditions-table-body');
    const archiveTbody = document.getElementById('conditions-archive-table-body');
    if (!activeTbody) return;
    
    const statusOptions = ['Pending', 'In Progress', 'Resolved', 'Escalated'];
    const isManager = State.currentUser?.role === 'Manager';
    const isHR = State.currentUser?.area === 'HR' || State.currentUser?.role === 'HR';
    const managers = State.users.filter(u => u.role === 'Manager').map(u => u.name);
    
    const activeConditions = State.hrConditions.filter(item => !['Resolved', 'Completed', 'Closed'].includes(item.status));
    const archivedConditions = State.hrConditions.filter(item => ['Resolved', 'Completed', 'Closed'].includes(item.status));
    
    const renderConditionRow = (item, idx) => {
      const disabled = item.status === 'Completed' && !isManager;
      const tooltip = disabled ? 'Only managers can reopen completed records.' : '';
      let options = statusOptions
        .filter(s => s !== 'Escalated' || isHR || item.status === 'Escalated')
        .map(s => `<option value="${s}" ${s === item.status ? 'selected' : ''}>${s}</option>`)
        .join('');
      if (!statusOptions.includes(item.status)) {
        options = `<option selected disabled>${item.status}</option>` + options;
      }
      
      return `
        <tr>
          <td>${item.no}</td>
          <td>${item.fullName}</td>
          <td>${item.lastName}</td>
          <td>${item.init}</td>
          <td>${item.persal}</td>
          <td>${item.idNumber}</td>
          <td>${item.queryType}</td>
          <td>${item.dateLodged}</td>
          <td>${item.status}</td>
          <td>
            <select data-condition-status data-index="${idx}" ${disabled ? 'disabled' : ''} title="${tooltip}">
              ${options}
            </select>
          </td>
          <td>${item.statusHistory?.map(h => `${h.status} @ ${h.time}`).join(' → ') || '-'}</td>
          <td>${item.salaryScale}</td>
          <td>${item.notch}</td>
          <td>${item.leaveBal}</td>
          <td>${item.serviceYrs}</td>
          <td>${item.department}</td>
          <td>${item.dateResolved || '-'}</td>
          <td>${item.remarks}</td>
        </tr>
      `;
    };

    activeTbody.innerHTML = activeConditions.map(item => renderConditionRow(item, State.hrConditions.indexOf(item))).join('');
    if (archiveTbody) {
      archiveTbody.innerHTML = archivedConditions.length ? archivedConditions.map(item => renderConditionRow(item, State.hrConditions.indexOf(item))).join('') : '<tr><td colspan="18" style="text-align:center;padding:16px;">No archived conditions yet.</td></tr>';
    }
  },
  
  renderPensionsTable() {
    const tbody = document.getElementById('pension-table-body');
    if (!tbody) return;
    
    const statusOptions = ['Pending', 'In Progress', 'Submitted to GEPF', 'Completed'];
    
    tbody.innerHTML = State.hrPensions.map((item, idx) => {
      const options = statusOptions.map(s => 
        `<option value="${s}" ${s === item.status ? 'selected' : ''}>${s}</option>`
      ).join('');
      
      return `
        <tr>
          <td>${item.no}</td>
          <td>${item.fullName}</td>
          <td>${item.lastName}</td>
          <td>${item.init}</td>
          <td>${item.persal}</td>
          <td>${item.idNumber}</td>
          <td>${item.caseType}</td>
          <td>${item.exitDate}</td>
          <td>${item.pensionFund}</td>
          <td>${item.memberNo}</td>
          <td>${item.serviceYrs}</td>
          <td>${item.pensionAmount}</td>
          <td>
            <select data-pension-status data-index="${idx}">
              ${options}
            </select>
          </td>
          <td>${item.statusHistory?.map(h => `<div>${h.status} @ ${h.time}</div>`).join('') || '-'}</td>
          <td>${item.remarks}</td>
        </tr>
      `;
    }).join('');
  },
  
  renderSuppliers() {
    if (!DOM.supplierList) return;
    
    if (!State.suppliers.length) {
      DOM.supplierList.innerHTML = '<p>No suppliers registered yet.</p>';
      return;
    }
    
    DOM.supplierList.innerHTML = State.suppliers.map((supplier, idx) => {
      const usageCount = supplier.awardCount || 0;
      const usageClass = usageCount <= 5 ? 'usage-green' : 
                        usageCount <= 8 ? 'usage-amber' : 'usage-red';
      
      const attachmentCount = supplier.attachments?.length || 0;
      return `
        <div class="supplier-card">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
            <div>
              <strong>${supplier.companyName}</strong>
              <div class="usage-pill ${usageClass}">Usage ${usageCount}</div>
            </div>
            <div class="status-pill ${supplier.status.toLowerCase()}">${supplier.status}</div>
          </div>
          <p>Reg No: ${supplier.regNo} | Email: ${supplier.email} | Phone: ${supplier.phone}</p>
          <p>Attachments: ${attachmentCount}</p>
        </div>
      `;
    }).join('');
  },
  
  renderSuppliersTable() {
    const tbody = document.getElementById('suppliers-table-body');
    if (!tbody) return;
    
    const statusOptions = ['Active', 'Inactive', 'Pending Approval', 'Suspended', 'Awarded'];
    
    tbody.innerHTML = State.suppliers.map((supplier, idx) => {
      const options = statusOptions.map(s => 
        `<option value="${s}" ${s === supplier.status ? 'selected' : ''}>${s}</option>`
      ).join('');
      
      const selected = supplier.selected ? 'checked' : '';
      const disabled = supplier.status !== 'Active' ? 'disabled' : '';
      const attachmentCount = supplier.attachments?.length || 0;
      const viewLabel = attachmentCount ? `View (${attachmentCount})` : 'No attachments';
      
      return `
        <tr>
          <td>
            <input type="checkbox" data-supplier-select data-index="${idx}" ${selected} ${disabled} />
          </td>
          <td>${supplier.no}</td>
          <td>${supplier.companyName}</td>
          <td>${supplier.regNo}</td>
          <td>${supplier.directorName}</td>
          <td>${supplier.email}</td>
          <td>${supplier.phone}</td>
          <td>${supplier.vatNo}</td>
          <td>${supplier.sarsTaxNo}</td>
          <td>${supplier.sarsExpiry}</td>
          <td>${supplier.regDate}</td>
          <td>${supplier.status}</td>
          <td>${supplier.rfqSent || 0}</td>
          <td>${supplier.responses || 0}</td>
          <td>${supplier.awards || 0}</td>
          <td>
            <button type="button" data-action="toggle-supplier-edit" data-index="${idx}">Edit</button>
            <button type="button" data-action="record-provider-response" data-index="${idx}">Record Response</button>
            <button type="button" data-action="award-provider" data-index="${idx}">Award</button>
          </td>
          <td>
            <button type="button" data-action="view-attachments" data-index="${idx}">${viewLabel}</button>
            <button type="button" data-action="upload-supplier-attachments" data-index="${idx}">Upload</button>
          </td>
          <td>${supplier.remarks}</td>
        </tr>
      `;
    }).join('');
    
    this.renderRFQSummary();
  },

  renderTaskAssignees() {
    const hrSelect = document.getElementById('task-assignee');
    const scmSelect = document.getElementById('scm-task-assignee');
    if (hrSelect) {
      hrSelect.innerHTML = '<option value="">Select HR staff member</option>' +
        State.users.filter(user => user.role === 'Staff' && user.area === 'HR')
          .map(user => `<option value="${user.name}">${user.name}</option>`)
          .join('');
    }
    if (scmSelect) {
      scmSelect.innerHTML = '<option value="">Select SCM staff member</option>' +
        State.users.filter(user => user.role === 'Staff' && user.area === 'SCM')
          .map(user => `<option value="${user.name}">${user.name}</option>`)
          .join('');
    }
  },

  renderRFQSummary() {
    if (!DOM.rfqSelectionSummary) return;
    const selectedActiveSuppliers = State.suppliers.filter(s => s.selected && s.status === 'Active');
    DOM.rfqSelectionSummary.textContent = `Selected active providers: ${selectedActiveSuppliers.length}`;
    if (DOM.rfqSendTo) {
      DOM.rfqSendTo.value = selectedActiveSuppliers.map(s => s.email).filter(Boolean).join(', ');
    }
  },

  renderExitAssigneeDropdown() {
    if (!DOM.exitAssignedTo) return;
    const staffUsers = State.users.filter(user => user.role === 'Staff');
    const assignees = staffUsers.length ? staffUsers : State.users.filter(user => user.role === 'Manager');
    DOM.exitAssignedTo.innerHTML = '<option value="">-- Select Staff --</option>' +
      assignees
        .map(user => `<option value="${user.name}">${user.name}</option>`)
        .join('');
  },

  renderExitManagement() {
    if (!DOM.exitTable1Body || !DOM.exitTable2Body) return;
    
    if (!State.exitCases.length) {
      DOM.exitTable1Body.innerHTML = '<tr><td colspan="16" style="text-align: center; padding: 20px;">No exit cases assigned yet.</td></tr>';
      DOM.exitTable2Body.innerHTML = '<tr><td colspan="15" style="text-align: center; padding: 20px;">No exit cases assigned yet.</td></tr>';
      const archiveBody = document.getElementById('exit-archive-table-body');
      if (archiveBody) {
        archiveBody.innerHTML = '<tr><td colspan="11" style="text-align:center;padding:16px;">No archived exit cases yet.</td></tr>';
      }
      return;
    }

    // TABLE 1: Application Details
    const activeExitCases = State.exitCases.filter(c => !['Resolved', 'Completed', 'Closed'].includes((c.table2?.status || '').trim()));
    const archivedExitCases = State.exitCases.filter(c => ['Resolved', 'Completed', 'Closed'].includes((c.table2?.status || '').trim()));

    DOM.exitTable1Body.innerHTML = activeExitCases.map((exitCase) => {
      const table2Data = exitCase.table2 || {};
      const actualIdx = State.exitCases.indexOf(exitCase);
      const workingDays = Utils.calculateNetworkDays(exitCase.dateAllocated, new Date().toISOString().split('T')[0]);
      const workingDaysClass = Utils.getNetworkDaysClass(workingDays);
      const asdTimeLapse = Utils.calculateNetworkDays(table2Data.asdDateSigned, table2Data.asdDateOut);
      const asdTimeLapseClass = Utils.getNetworkDaysClass(asdTimeLapse);
      const attachCount = Object.values(exitCase.attachments || {}).flat().length;
      
      return `
        <tr>
          <td>${exitCase.lecturerName}</td>
          <td>${exitCase.lecturerSurname || ''}</td>
          <td>${exitCase.persalNo}</td>
          <td>${exitCase.lecturerIdNumber || ''}</td>
          <td>${exitCase.exitType}</td>
          <td>${exitCase.dateApplicationReceived}</td>
          <td>${exitCase.terminationDate}</td>
          <td>${exitCase.dateTermPersal}</td>
          <td>${exitCase.assignedTo}</td>
          <td>${exitCase.dateAllocated}</td>
          <td class="${workingDaysClass}">${workingDays}</td>
          <td><input type="date" class="exit-date-input" data-field="asdDateSigned" data-idx="${actualIdx}" value="${table2Data.asdDateSigned || ''}" /></td>
          <td><input type="date" class="exit-date-input" data-field="asdDateOut" data-idx="${actualIdx}" value="${table2Data.asdDateOut || ''}" /></td>
          <td class="${asdTimeLapseClass}">${table2Data.asdDateSigned && table2Data.asdDateOut ? asdTimeLapse : ''}</td>
          <td>${attachCount} <button class="view-attachments-btn" data-exit-idx="${actualIdx}">View</button></td>
          <td><button class="edit-btn" data-exit-idx="${actualIdx}">Edit</button></td>
          <td><button class="upload-btn" data-exit-idx="${actualIdx}">Upload</button></td>
        </tr>
      `;
    }).join('');

    const archiveBody = document.getElementById('exit-archive-table-body');
    if (archiveBody) {
      archiveBody.innerHTML = archivedExitCases.length ? archivedExitCases.map((exitCase) => {
        const table2Data = exitCase.table2 || {};
        const asdTimeLapse = Utils.calculateNetworkDays(table2Data.asdDateSigned, table2Data.asdDateOut);
        const archiveLabel = table2Data.status ? `${table2Data.status}${table2Data.action && table2Data.status !== table2Data.action ? ` (${table2Data.action})` : ''}` : 'Pending';
        return `
          <tr>
            <td>${exitCase.lecturerName}</td>
            <td>${exitCase.lecturerSurname || ''}</td>
            <td>${exitCase.persalNo}</td>
            <td>${exitCase.lecturerIdNumber || ''}</td>
            <td>${exitCase.exitType}</td>
            <td>${exitCase.assignedTo}</td>
            <td>${exitCase.dateAllocated}</td>
            <td>${archiveLabel}</td>
            <td>${table2Data.asdDateSigned || ''}</td>
            <td>${table2Data.asdDateOut || ''}</td>
            <td>${table2Data.asdDateSigned && table2Data.asdDateOut ? asdTimeLapse : ''}</td>
          </tr>
        `;
      }).join('') : '<tr><td colspan="11" style="text-align:center;padding:16px;">No archived exit cases yet.</td></tr>';
    }

    // TABLE 2: Processing Details
    DOM.exitTable2Body.innerHTML = activeExitCases.map((exitCase) => {
      const table2Data = exitCase.table2 || {};
      const actualIdx = State.exitCases.indexOf(exitCase);
      const workingDaysDateSigned = Utils.calculateNetworkDays(table2Data.dateSigned, table2Data.dateOut);
      const workingDaysSubmitted = Utils.calculateNetworkDays(table2Data.dateSubmitted, table2Data.dateReceived);
      const totalWorkingDays = workingDaysDateSigned + workingDaysSubmitted + (table2Data.workingDays || 0);
      const workingDaysClass1 = Utils.getNetworkDaysClass(workingDaysDateSigned);
      const workingDaysClass2 = Utils.getNetworkDaysClass(workingDaysSubmitted);
      const totalAgingWeeks = Utils.convertToWeeksAndDays(totalWorkingDays);
      
      return `
        <tr>
          <td>${exitCase.lecturerName}</td>
          <td><input type="date" class="exit-date-input" data-field="dateSigned" data-idx="${actualIdx}" value="${table2Data.dateSigned || ''}" /></td>
          <td><input type="date" class="exit-date-input" data-field="dateOut" data-idx="${actualIdx}" value="${table2Data.dateOut || ''}" /></td>
          <td class="${workingDaysClass1}">${workingDaysDateSigned}</td>
          <td><input type="date" class="exit-date-input" data-field="dateSubmitted" data-idx="${actualIdx}" value="${table2Data.dateSubmitted || ''}" /></td>
          <td><input type="date" class="exit-date-input" data-field="dateReceived" data-idx="${actualIdx}" value="${table2Data.dateReceived || ''}" /></td>
          <td class="${workingDaysClass2}">${workingDaysSubmitted}</td>
          <td><input type="date" class="exit-date-input" data-field="dateDccReceived" data-idx="${actualIdx}" value="${table2Data.dateDccReceived || ''}" /></td>
          <td><input type="date" class="exit-date-input" data-field="dateApproved" data-idx="${actualIdx}" value="${table2Data.dateApproved || ''}" /></td>
          <td>
            <select class="exit-pcm-status" data-idx="${actualIdx}">
              <option value="">-- Select --</option>
              <option value="Approved" ${table2Data.pcmStatus === 'Approved' ? 'selected' : ''}>Approved</option>
              <option value="Rejected" ${table2Data.pcmStatus === 'Rejected' ? 'selected' : ''}>Rejected</option>
            </select>
          </td>
          <td><textarea class="exit-remarks-input" data-idx="${actualIdx}" style="min-height: 40px; width: 100%;">${table2Data.remarks || ''}</textarea></td>
          <td><input type="date" class="exit-date-input" data-field="datePaid" data-idx="${actualIdx}" value="${table2Data.datePaid || ''}" /></td>
          <td>
            <select class="exit-action-select" data-idx="${actualIdx}">
              <option value="">-- Select Action --</option>
              <option value="Escalate" ${table2Data.action === 'Escalate' ? 'selected' : ''}>Escalate</option>
              <option value="Resolved" ${table2Data.action === 'Resolved' ? 'selected' : ''}>Resolved</option>
            </select>
          </td>
          <td class="${Utils.getNetworkDaysClass(totalWorkingDays)}">${totalWorkingDays}</td>
          <td>${totalAgingWeeks}</td>
        </tr>
      `;
    }).join('');
  },

  renderAuditTrail() {
    const auditContainer = document.getElementById('audit-log');
    if (!auditContainer) return;
    if (!State.auditTrail?.length) {
      auditContainer.innerHTML = '<p>No audit entries yet.</p>';
      return;
    }
    auditContainer.innerHTML = State.auditTrail.slice(0, 50).map(entry => `
      <div class="audit-entry">
        <div><strong>${entry.timestamp}</strong> — ${entry.user} (${entry.role})</div>
        <div><em>${entry.action}</em> on <strong>${entry.target}</strong></div>
        <div>${entry.details}</div>
      </div>
    `).join('');
  },

  renderInternalDashboard() {
    this.renderInternalCounts();
    this.renderStaffProfile();
    this.renderAccountList();
  },

  renderNotifications() {
    if (!DOM.notifCount) return;
    const unread = (State.notifications || []).filter(n => !n.read && (!State.currentUser || n.to === State.currentUser.username || n.to === State.currentUser.name)).length;
    DOM.notifCount.textContent = unread > 0 ? String(unread) : '0';
  },
  
  renderInternalCounts() {
    if (DOM.hrRecordCount) DOM.hrRecordCount.textContent = State.leaveRequests.length;
    if (DOM.scmRecordCount) DOM.scmRecordCount.textContent = State.suppliers.length;
  },
  
  renderStaffProfile() {
    if (!State.currentUser) return;
    
    const area = State.currentUserArea || State.currentUser.area || 'N/A';
    if (DOM.staffProfileStatus) DOM.staffProfileStatus.value = 'Active';
    if (DOM.staffEmail) DOM.staffEmail.value = State.currentUser.username + '@company.com';
    if (DOM.staffDepartment) DOM.staffDepartment.value = area;
  },
  
  renderAccountList() {
    if (!DOM.internalAccountList || State.currentUser?.role !== 'Manager') return;

    const hrUsers = State.users.filter(u => u.area === 'HR');
    const scmUsers = State.users.filter(u => u.area === 'SCM');

    DOM.internalAccountList.innerHTML = `
      <div class="account-section">
        <h4>HR Staff</h4>
        <table style="width:100%;border-collapse:collapse;margin-bottom:12px;">
          <thead><tr><th>Name</th><th>Username</th><th>Department/Area</th><th>Status</th></tr></thead>
          <tbody>
            ${hrUsers.map(u => `<tr><td>${u.name}</td><td>${u.username}</td><td>${u.area || ''}</td><td>${u.status || 'Active'}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>
      <div class="account-section">
        <h4>SCM Staff</h4>
        <table style="width:100%;border-collapse:collapse;">
          <thead><tr><th>Name</th><th>Username</th><th>Department/Area</th><th>Status</th></tr></thead>
          <tbody>
            ${scmUsers.map(u => `<tr><td>${u.name}</td><td>${u.username}</td><td>${u.area || ''}</td><td>${u.status || 'Active'}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>
    `;
  }
};

// ============================================================================
// EVENT HANDLERS - ACTIONS
// ============================================================================

const ActionHandlers = {
  pendingSupplierEditIndex: null,
  pendingExitEditIndex: null,

  init() {
    // Leave actions
    document.addEventListener('click', (e) => {
      if (e.target.matches('[data-action="approve-leave"]')) {
        this.approveLeave(Number(e.target.dataset.index));
      }
      if (e.target.matches('[data-action="decline-leave"]')) {
        this.declineLeave(Number(e.target.dataset.index));
      }
      if (e.target.matches('[data-action="mark-done"]')) {
        this.markTaskDone(Number(e.target.dataset.index));
      }
      if (e.target.matches('[data-action="approve-task"]')) {
        this.approveTask(Number(e.target.dataset.index));
      }
      if (e.target.matches('[data-action="reject-task"]')) {
        this.rejectTask(Number(e.target.dataset.index));
      }
      // Exit management row buttons
      if (e.target.matches('.edit-btn')) {
        this.editExitCase(Number(e.target.dataset.exitIdx));
      }
      if (e.target.matches('.upload-btn')) {
        this.openExitUploadModal(Number(e.target.dataset.exitIdx));
      }
      if (e.target.matches('.view-attachments-btn')) {
        this.openExitAttachments(Number(e.target.dataset.exitIdx));
      }
      if (e.target.matches('[data-action="delete-exit-attachment"]')) {
        const idx = Number(e.target.dataset.idx);
        const docType = e.target.dataset.docType;
        const fileIndex = Number(e.target.dataset.fileIndex);
        this.deleteExitAttachment(idx, docType, fileIndex);
      }
      if (e.target.matches('[data-action="view-exit-attachment"]')) {
        const idx = Number(e.target.dataset.idx);
        const docType = e.target.dataset.docType;
        const fileIndex = Number(e.target.dataset.fileIndex);
        const exitCase = State.exitCases[idx];
        if (exitCase && exitCase.attachments && exitCase.attachments[docType] && exitCase.attachments[docType][fileIndex]) {
          const f = exitCase.attachments[docType][fileIndex];
          const w = window.open('about:blank');
          w.document.write(`<title>${f.name}</title><img src="${f.dataURL}" style="max-width:100%;height:auto;">`);
        }
      }
    });
    
    // Status dropdowns and table interactions
    document.addEventListener('change', (e) => {
      if (e.target.matches('[data-condition-status]')) {
        this.updateConditionStatus(Number(e.target.dataset.index), e.target.value);
      }
      if (e.target.matches('[data-pension-status]')) {
        this.updatePensionStatus(Number(e.target.dataset.index), e.target.value);
      }
      if (e.target.matches('[data-action="set-user-status"]')) {
        this.updateUserStatus(Number(e.target.dataset.index), e.target.value);
      }
      if (e.target.matches('[data-supplier-status]')) {
        this.updateSupplierStatus(Number(e.target.dataset.index), e.target.value);
      }
      if (e.target.matches('[data-supplier-select]')) {
        this.toggleSupplierSelect(Number(e.target.dataset.index), e.target.checked);
      }
    });

    document.addEventListener('click', (e) => {
      if (e.target.matches('[data-action="toggle-supplier-edit"]')) {
        this.toggleSupplierEdit(Number(e.target.dataset.index));
      }
      if (e.target.matches('[data-action="view-attachments"]')) {
        this.viewSupplierAttachments(Number(e.target.dataset.index));
      }
      if (e.target.matches('[data-action="upload-supplier-attachments"]')) {
        this.openSupplierAttachmentModal(Number(e.target.dataset.index));
      }
      if (e.target.matches('#modal-upload-button')) {
        this.saveSupplierAttachment();
      }
      if (e.target.matches('#modal-save-supplier')) {
        this.saveSupplierDetails();
      }
      if (e.target.matches('#reset-password-btn')) {
        this.openPasswordResetModal();
      }
      if (e.target.matches('#modal-change-password')) {
        this.savePasswordReset();
      }
      if (e.target.matches('#send-rfq')) {
        this.sendRFQ();
      }
      if (e.target.matches('[data-action="record-provider-response"]')) {
        this.recordProviderResponse(Number(e.target.dataset.index));
      }
      if (e.target.matches('[data-action="award-provider"]')) {
        this.awardProvider(Number(e.target.dataset.index));
      }
      if (e.target.matches('#modal-close')) {
        UI.closeModal();
      }
    });
    
    // Internal handlers
    if (DOM.staffProfileUpdate) {
      DOM.staffProfileUpdate.addEventListener('click', () => {
        UI.notify('Profile updated!', 'success');
      });
    }
    
    if (DOM.internalAccountForm?.querySelector('#internal-account-submit')) {
      DOM.internalAccountForm.querySelector('#internal-account-submit').addEventListener('click', (e) => {
        e.preventDefault();
        this.addStaffAccount();
      });
    }
    
    if (DOM.exportAllData) {
      DOM.exportAllData.addEventListener('click', () => this.exportData());
    }
    
    if (DOM.clearData) {
      DOM.clearData.addEventListener('click', () => this.clearData());
    }
    
    // SCM handlers
    if (document.getElementById('refresh-suppliers')) {
      document.getElementById('refresh-suppliers').addEventListener('click', () => {
        Render.renderSuppliersTable();
        UI.notify('Suppliers refreshed', 'success');
      });
    }
    
    if (document.getElementById('export-suppliers')) {
      document.getElementById('export-suppliers').addEventListener('click', () => this.exportSuppliers());
    }
    
    // SCM register tab switching
    document.addEventListener('click', (e) => {
      if (e.target.matches('.scm-register-btn')) {
        const tabId = e.target.dataset.scmTab;
        document.querySelectorAll('.scm-register-btn').forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');
        document.querySelectorAll('.scm-register-panel').forEach(panel => panel.classList.add('hidden'));
        document.getElementById(tabId).classList.remove('hidden');
      }
      if (e.target.matches('.hr-register-btn')) {
        const tabId = e.target.dataset.hrTab;
        document.querySelectorAll('.hr-register-btn').forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');
        document.querySelectorAll('.hr-register-panel').forEach(panel => panel.classList.add('hidden'));
        document.getElementById(tabId).classList.remove('hidden');
      }
      if (e.target.matches('.switch-hr-register')) {
        const targetId = e.target.dataset.target;
        document.querySelectorAll('.hr-register-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelector(`.hr-register-btn[data-hr-tab="${targetId}"]`)?.classList.add('active');
        document.querySelectorAll('.hr-register-panel').forEach(panel => panel.classList.add('hidden'));
        document.getElementById(targetId).classList.remove('hidden');
      }
    });

    // Exit Management handlers
    if (DOM.exitAssignBtn) {
      DOM.exitAssignBtn.onclick = this.assignExitCase.bind(this);
    } else {
      console.warn('Exit assign button not found during ActionHandlers.init');
    }

    document.body.addEventListener('click', (e) => {
      const assignButton = e.target instanceof Element && e.target.closest('#exit-assign-btn');
      if (assignButton) {
        this.assignExitCase();
        return;
      }
      if (e.target.matches('[data-exit-idx].edit-btn')) {
        this.editExitCase(Number(e.target.dataset.exitIdx));
      }
      if (e.target.matches('[data-exit-idx].upload-btn')) {
        this.openExitUploadModal(Number(e.target.dataset.exitIdx));
      }
    });

    document.addEventListener('change', (e) => {
      if (e.target.matches('.exit-date-input')) {
        this.onExitDateChange(e);
      }
      if (e.target.matches('.exit-pcm-status')) {
        this.updateExitPcmStatus(Number(e.target.dataset.idx), e.target.value);
      }
      if (e.target.matches('.exit-action-select')) {
        this.updateExitAction(Number(e.target.dataset.idx), e.target.value);
      }
    });

    document.addEventListener('blur', (e) => {
      if (e.target.matches('.exit-remarks-input')) {
        this.updateExitRemarks(Number(e.target.dataset.idx), e.target.value);
      }
    }, true);

    if (DOM.exitUploadSave) {
      DOM.exitUploadSave.addEventListener('click', () => this.saveExitUploads());
    }
    
    if (DOM.exitUploadCancel) {
      DOM.exitUploadCancel.addEventListener('click', () => {
        DOM.uploadDocsModal.classList.add('hidden');
      });
    }

    if (DOM.notifBtn) {
      DOM.notifBtn.addEventListener('click', () => {
        const me = State.currentUser;
        const list = (State.notifications || []).filter(n => !me || n.to === me.username || n.to === me.name);
        const html = list.length ? list.map(n => `<div style="padding:8px;border-bottom:1px solid #eee;"><strong>${n.message}</strong><div style="font-size:12px;color:#666;">${n.timestamp}</div></div>`).join('') : '<p>No notifications</p>';
        UI.openModal(`<div><h3>Notifications</h3><div style="max-height:400px;overflow:auto;padding-top:8px;">${html}</div></div>`);
      });
    }

    if (document.getElementById('refresh-exit-mgmt')) {
      document.getElementById('refresh-exit-mgmt').addEventListener('click', () => {
        Render.renderExitManagement();
        UI.notify('Exit management refreshed', 'success');
      });
    }

    if (document.getElementById('export-exit-mgmt')) {
      document.getElementById('export-exit-mgmt').addEventListener('click', () => this.exportExitCases());
    }
  },
  
  approveLeave(index) {
    const req = State.leaveRequests[index];
    if (!req) return;
    
    const comment = prompt('Approval conditions or comments:');
    if (comment === null) return;
    
    req.status = 'Approved';
    req.managerComment = comment.trim() || 'Approved';
    Storage.save();
    Render.renderLeaveRequests();
    UI.notify('Leave approved', 'success');
  },
  
  declineLeave(index) {
    const req = State.leaveRequests[index];
    if (!req) return;
    
    const comment = prompt('Reason for declining:');
    if (comment === null) return;
    
    req.status = 'Declined';
    req.managerComment = comment.trim() || 'Declined';
    Storage.save();
    Render.renderLeaveRequests();
    UI.notify('Leave declined', 'success');
  },
  
  markTaskDone(index) {
    const task = State.tasks[index];
    if (!task) return;
    
    task.status = 'Completed';
    task.history = task.history || [];
    task.history.push({
      sender: State.currentUser.name,
      message: 'Task marked complete.',
      time: new Date().toLocaleString()
    });
    Storage.save();
    Render.renderTasks();
    UI.notify('Task marked done', 'success');
  },
  
  approveTask(index) {
    const task = State.tasks[index];
    if (!task) return;
    
    task.status = 'Approved';
    task.history = task.history || [];
    task.history.push({
      sender: 'Manager',
      message: 'Approved.',
      time: new Date().toLocaleString()
    });
    Storage.save();
    Render.renderTasks();
    UI.notify('Task approved', 'success');
  },
  
  rejectTask(index) {
    const task = State.tasks[index];
    if (!task) return;
    
    task.status = 'Rejected';
    task.history = task.history || [];
    task.history.push({
      sender: 'Manager',
      message: 'Rejected.',
      time: new Date().toLocaleString()
    });
    Storage.save();
    Render.renderTasks();
    UI.notify('Task rejected', 'success');
  },
  
  updateConditionStatus(index, newStatus) {
    const condition = State.hrConditions[index];
    if (!condition) return;

    const isHR = State.currentUser?.area === 'HR' || State.currentUser?.role === 'HR';
    const managers = State.users.filter(u => u.role === 'Manager');

    if (newStatus === 'Escalated' && !isHR) {
      UI.notify('Only HR may escalate conditions.', 'warning');
      Render.renderConditionsTable();
      return;
    }

    condition.statusHistory = condition.statusHistory || [];
    if (condition.status !== newStatus) {
      condition.statusHistory.push({ status: condition.status, time: new Date().toLocaleString() });
    }
    condition.status = newStatus;

    if (newStatus === 'Escalated') {
      condition.escalatedTo = managers.length ? managers[0].name : 'Manager';
      condition.statusHistory.push({ status: `Escalated to ${condition.escalatedTo}`, time: new Date().toLocaleString() });
      UI.notify(`Condition escalated to ${condition.escalatedTo}.`, 'info');
    }
    if (newStatus === 'Completed' || newStatus === 'Closed') {
      condition.dateResolved = new Date().toLocaleDateString();
    }
    Storage.save();
    Render.renderConditionsTable();
  },
  
  updatePensionStatus(index, newStatus) {
    const pension = State.hrPensions[index];
    if (!pension) return;
    
    pension.statusHistory = pension.statusHistory || [];
    if (pension.status !== newStatus) {
      pension.statusHistory.push({ status: pension.status, time: new Date().toLocaleString() });
    }
    pension.status = newStatus;
    Storage.save();
    Render.renderPensionsTable();
  },
  
  updateSupplierStatus(index, newStatus) {
    const supplier = State.suppliers[index];
    if (!supplier) return;
    
    supplier.status = newStatus;
    supplier.isEditing = false;
    Storage.save();
    Audit.log('Status updated', supplier.companyName, `Status set to ${newStatus}`);
    this.renderSuppliersTable();
  },

  toggleSupplierSelect(index, isSelected) {
    const supplier = State.suppliers[index];
    if (!supplier) return;
    supplier.selected = isSelected;
    Storage.save();
    Render.renderRFQSummary();
  },

  toggleSupplierEdit(index) {
    this.openSupplierEditModal(index);
  },

  openSupplierEditModal(index) {
    const supplier = State.suppliers[index];
    if (!supplier) return;
    this.pendingSupplierEditIndex = index;
    UI.openModal(`
      <h3>Edit Service Provider</h3>
      <div class="form-grid">
        <label>Company Name</label>
        <input type="text" id="modal-supplier-name" value="${supplier.companyName}" />
        <label>Company Reg. No.</label>
        <input type="text" id="modal-supplier-reg" value="${supplier.regNo}" />
        <label>Director Name</label>
        <input type="text" id="modal-supplier-director" value="${supplier.directorName}" />
        <label>Director ID</label>
        <input type="text" id="modal-supplier-director-id" value="${supplier.directorId}" />
        <label>Email</label>
        <input type="email" id="modal-supplier-email" value="${supplier.email}" />
        <label>Phone</label>
        <input type="tel" id="modal-supplier-phone" value="${supplier.phone}" />
        <label>VAT No.</label>
        <input type="text" id="modal-supplier-vat" value="${supplier.vatNo}" />
        <label>SARS Tax No.</label>
        <input type="text" id="modal-supplier-sars" value="${supplier.sarsTaxNo}" />
        <label>SARS Expiry</label>
        <input type="date" id="modal-supplier-sars-expiry" value="${supplier.sarsExpiry}" />
        <label>Status</label>
        <select id="modal-supplier-status">
          ${['Active', 'Inactive', 'Pending Approval', 'Suspended'].map(status => `
            <option value="${status}" ${status === supplier.status ? 'selected' : ''}>${status}</option>
          `).join('')}
        </select>
        <label>Registration Date</label>
        <input type="date" id="modal-supplier-reg-date" value="${supplier.regDate}" />
        <label>Remarks</label>
        <textarea id="modal-supplier-remarks">${supplier.remarks || ''}</textarea>
        <label></label>
        <button type="button" id="modal-save-supplier">Save Provider</button>
      </div>
    `);
  },

  saveSupplierDetails() {
    const index = this.pendingSupplierEditIndex;
    const supplier = State.suppliers[index];
    if (!supplier) return;
    supplier.companyName = document.getElementById('modal-supplier-name')?.value || supplier.companyName;
    supplier.regNo = document.getElementById('modal-supplier-reg')?.value || supplier.regNo;
    supplier.directorName = document.getElementById('modal-supplier-director')?.value || supplier.directorName;
    supplier.directorId = document.getElementById('modal-supplier-director-id')?.value || supplier.directorId;
    supplier.email = document.getElementById('modal-supplier-email')?.value || supplier.email;
    supplier.phone = document.getElementById('modal-supplier-phone')?.value || supplier.phone;
    supplier.vatNo = document.getElementById('modal-supplier-vat')?.value || supplier.vatNo;
    supplier.sarsTaxNo = document.getElementById('modal-supplier-sars')?.value || supplier.sarsTaxNo;
    supplier.sarsExpiry = document.getElementById('modal-supplier-sars-expiry')?.value || supplier.sarsExpiry;
    supplier.status = document.getElementById('modal-supplier-status')?.value || supplier.status;
    supplier.regDate = document.getElementById('modal-supplier-reg-date')?.value || supplier.regDate;
    supplier.remarks = document.getElementById('modal-supplier-remarks')?.value || supplier.remarks;
    Storage.save();
    this.pendingSupplierEditIndex = null;
    Audit.log('Provider details updated', supplier.companyName, `Updated contact details and status`);
    UI.notify('Provider details saved.', 'success');
    UI.closeModal();
    Render.renderSuppliersTable();
  },

  openPasswordResetModal() {
    if (!State.currentUser) return;
    UI.openModal(`
      <h3>Reset Password</h3>
      <div class="form-grid">
        <label>Username</label>
        <input type="text" id="modal-reset-username" readonly value="${State.currentUser.username}" />
        <label>New Password</label>
        <input type="password" id="modal-new-password" />
        <label>Confirm Password</label>
        <input type="password" id="modal-confirm-password" />
        <label></label>
        <button type="button" id="modal-change-password">Save New Password</button>
      </div>
    `);
  },

  savePasswordReset() {
    const username = document.getElementById('modal-reset-username')?.value;
    const newPassword = document.getElementById('modal-new-password')?.value;
    const confirmPassword = document.getElementById('modal-confirm-password')?.value;
    if (!username || !newPassword || !confirmPassword) {
      UI.notify('Please fill in both password fields.', 'error');
      return;
    }
    if (newPassword !== confirmPassword) {
      UI.notify('Passwords do not match.', 'error');
      return;
    }
    const account = State.users.find(u => u.username === username);
    if (!account) {
      UI.notify('User account not found.', 'error');
      return;
    }
    account.password = newPassword;
    if (State.currentUser?.username === username) {
      State.currentUser.password = newPassword;
    }
    Storage.save();
    Audit.log('Password reset', username, 'Password updated by user.');
    UI.notify('Password updated successfully.', 'success');
    UI.closeModal();
  },

  updateUserStatus(index, status) {
    const user = State.users[index];
    if (!user) return;
    user.status = status;
    Storage.save();
    Audit.log('User status changed', user.username, `Status set to ${status}`);
    Render.renderAccountList();
    UI.notify(`User ${user.username} status set to ${status}.`, 'success');
  },

  viewSupplierAttachments(index) {
    const supplier = State.suppliers[index];
    if (!supplier) return;
    const attachments = supplier.attachments || [];
    if (!attachments.length) {
      UI.openModal('<p>No attachments available for this provider.</p>');
      return;
    }
    const content = attachments.map(att => `
      <div class="attachment-item">
        <strong>${att.type}</strong>: ${att.name}
        <div><a href="${att.dataURL}" target="_blank">View</a></div>
      </div>
    `).join('');
    UI.openModal(`<h3>Attachments for ${supplier.companyName}</h3>${content}`);
  },

  openSupplierAttachmentModal(index) {
    const supplier = State.suppliers[index];
    if (!supplier) return;
    State.pendingSupplierAttachmentIndex = index;
    const attachments = supplier.attachments || [];
    const existing = attachments.map(att => `
      <div class="attachment-item">
        <strong>${att.type}</strong>: ${att.name}
      </div>
    `).join('');
    UI.openModal(`
      <h3>Upload attachments for ${supplier.companyName}</h3>
      ${existing ? `<div>${existing}</div>` : '<p>No existing attachments.</p>'}
      <div class="field-group">
        <label>Choose documents</label>
        <input type="file" id="modal-attachment-input" multiple accept="application/pdf,image/*" />
      </div>
      <div class="field-group">
        <button type="button" id="modal-upload-button">Upload Documents</button>
      </div>
    `);
  },

  async saveSupplierAttachment() {
    const index = State.pendingSupplierAttachmentIndex;
    if (index === undefined || index === null) return;
    const supplier = State.suppliers[index];
    if (!supplier) return;
    const input = document.getElementById('modal-attachment-input');
    const files = input?.files ? Array.from(input.files) : [];
    if (!files.length) {
      UI.notify('Select files to upload before saving.', 'error');
      return;
    }
    const attachments = await Promise.all(files.map(file => {
      return new Promise(resolve => {
        const reader = new FileReader();
        reader.onload = () => resolve({
          name: file.name,
          type: file.type || 'application/octet-stream',
          dataURL: reader.result
        });
        reader.readAsDataURL(file);
      });
    }));
    supplier.attachments = supplier.attachments || [];
    supplier.attachments.push(...attachments);
    Storage.save();
    Audit.log('Upload attachments', supplier.companyName, `${attachments.length} new file(s)`);
    UI.notify('Attachments uploaded successfully', 'success');
    UI.closeModal();
    this.renderSuppliersTable();
  },

  sendRFQ() {
    const sender = DOM.managerEmail?.value?.trim() || 'Unknown sender';
    const message = document.getElementById('notification-message')?.value?.trim() || '';
    const rfqFileInput = document.getElementById('rfq-file');
    const rfqFiles = rfqFileInput?.files ? Array.from(rfqFileInput.files).map(file => file.name) : [];
    const targets = State.suppliers.filter(s => s.selected && s.status === 'Active');
    if (!targets.length) {
      UI.notify('Select at least one active provider first.', 'error');
      return;
    }
    const providerEmails = targets.map(s => s.email).filter(Boolean).join(', ');
    const previewParts = [
      `RFQ sent by ${sender}`,
      `To: ${providerEmails}`,
      `Message: ${message}`
    ];
    if (rfqFiles.length) {
      previewParts.push(`Attached files: ${rfqFiles.join(', ')}`);
    }
    const preview = previewParts.join(' | ');
    if (DOM.emailPreview) {
      DOM.emailPreview.textContent = preview;
      DOM.emailPreview.classList.remove('hidden');
    }
    Audit.log('Send RFQ', 'Service Providers', preview);
    UI.notify(`RFQ sent to ${targets.length} active provider(s)`, 'success');
    targets.forEach(s => {
      s.rfqSent = (s.rfqSent || 0) + 1;
      s.selected = false;
    });
    if (DOM.rfqSendTo) DOM.rfqSendTo.value = '';
    if (rfqFileInput) rfqFileInput.value = '';
    Storage.save();
    Render.renderSuppliersTable();
  },

  recordProviderResponse(index) {
    const supplier = State.suppliers[index];
    if (!supplier) return;
    supplier.responses = (supplier.responses || 0) + 1;
    Storage.save();
    Audit.log('Provider response recorded', supplier.companyName, `Responses: ${supplier.responses}`);
    UI.notify(`Response recorded for ${supplier.companyName}`, 'success');
    Render.renderSuppliersTable();
  },

  awardProvider(index) {
    const supplier = State.suppliers[index];
    if (!supplier) return;
    supplier.awards = (supplier.awards || 0) + 1;
    supplier.status = 'Awarded';
    Storage.save();
    Audit.log('Provider awarded', supplier.companyName, `Awards: ${supplier.awards}`);
    UI.notify(`${supplier.companyName} marked as awarded`, 'success');
    Render.renderSuppliersTable();
  },

  addStaffAccount() {
    const name = document.getElementById('internal-account-name')?.value;
    const username = document.getElementById('internal-account-username')?.value;
    const password = document.getElementById('internal-account-password')?.value;
    const area = document.getElementById('internal-account-area')?.value || 'HR';
    
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!name || !username || !password) {
      UI.notify('Please fill all fields', 'error');
      return;
    }
    if (!emailPattern.test(username)) {
      UI.notify('Username must be a valid email address.', 'error');
      return;
    }
    const newUser = { username, password, role: 'Staff', area, name, status: 'Active', email: username };
    State.users.push(newUser);
    Storage.save();
    DOM.internalAccountForm.reset();
    Render.renderAccountList();
    Render.renderTaskAssignees();
    Render.renderExitAssigneeDropdown();
    UI.notify('Account created', 'success');
  },
  
  exportData() {
    const dataStr = JSON.stringify(State, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'hrscm-backup.json';
    link.click();
    URL.revokeObjectURL(url);
    UI.notify('Data exported', 'success');
  },
  
  clearData() {
    if (!confirm('Clear all data? This cannot be undone.')) return;
    State.leaveRequests = [];
    State.tasks = [];
    State.suppliers = [];
    Storage.save();
    Render.renderAll();
    UI.notify('Data cleared', 'success');
  },
  
  exportSuppliers() {
    const dataStr = JSON.stringify(State.suppliers, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'suppliers-backup.json';
    link.click();
    URL.revokeObjectURL(url);
    UI.notify('Suppliers exported', 'success');
  },

  // Exit Management Methods
  assignExitCase() {
    console.debug('assignExitCase triggered');
    try {
      State.exitCases = State.exitCases || [];
      const lecturerName = DOM.exitLecturerName?.value?.trim();
      const lecturerSurname = DOM.exitLecturerSurname?.value?.trim();
      const persalNo = DOM.exitPersalNo?.value?.trim();
      const idNumber = DOM.exitIdNumber?.value?.trim();
      const exitType = DOM.exitType?.value;
      const dateApplicationReceived = DOM.exitDateApplicationReceived?.value;
      const terminationDate = DOM.exitTerminationDate?.value;
      const dateTermPersal = DOM.exitDateTermPersal?.value;
      const assignedTo = DOM.exitAssignedTo?.value?.trim();
      const dateAllocated = DOM.exitDateAllocated?.value;

      if (!lecturerName || !persalNo || !idNumber || !exitType || !dateApplicationReceived || !terminationDate || !dateTermPersal || !assignedTo || !dateAllocated) {
        UI.notify('Please fill all fields', 'error');
        return;
      }

    const newCase = {
      no: State.exitCases.length + 1,
      lecturerName,
      lecturerSurname,
      persalNo,
      lecturerIdNumber: idNumber,
      exitType,
      dateApplicationReceived,
      terminationDate,
      dateTermPersal,
      assignedTo,
      dateAllocated,
      table2: { status: 'Pending' },
      attachments: {}
    };

    const wasEditing = this.pendingExitEditIndex !== null && this.pendingExitEditIndex !== undefined;
    if (wasEditing) {
      const existing = State.exitCases[this.pendingExitEditIndex];
      if (existing) {
        existing.lecturerName = lecturerName;
        existing.lecturerSurname = lecturerSurname;
        existing.persalNo = persalNo;
        existing.lecturerIdNumber = idNumber;
        existing.exitType = exitType;
        existing.dateApplicationReceived = dateApplicationReceived;
        existing.terminationDate = terminationDate;
        existing.dateTermPersal = dateTermPersal;
        existing.assignedTo = assignedTo;
        existing.dateAllocated = dateAllocated;

        Storage.save();
        Audit.log('Exit case updated', lecturerName, `Updated case details for ${assignedTo}`);
        this.pendingExitEditIndex = null;
        if (DOM.exitAssignBtn) DOM.exitAssignBtn.textContent = 'Assign Case';
      }
    } else {
      State.exitCases.push(newCase);
      Storage.save();
      Audit.log('Exit case assigned', lecturerName, `Assigned to ${assignedTo}, Type: ${exitType}`);
      // create notification for assigned staff user
      State.notifications = State.notifications || [];
      State.notifications.push({
        to: assignedTo,
        message: `New exit case assigned: ${lecturerName} ${lecturerSurname || ''}`.trim(),
        timestamp: new Date().toLocaleString(),
        read: false,
        caseNo: newCase.no
      });
      Storage.save();
      Render.renderNotifications();
    }

    // Clear form
    DOM.exitLecturerName.value = '';
    if (DOM.exitLecturerSurname) DOM.exitLecturerSurname.value = '';
    if (DOM.exitIdNumber) DOM.exitIdNumber.value = '';
    DOM.exitPersalNo.value = '';
    DOM.exitType.value = '';
    DOM.exitDateApplicationReceived.value = '';
    DOM.exitTerminationDate.value = '';
    DOM.exitDateTermPersal.value = '';
    DOM.exitAssignedTo.value = '';
    DOM.exitDateAllocated.value = '';

    Render.renderExitManagement();
    UI.notify(wasEditing ? 'Exit case updated successfully' : 'Exit case assigned successfully', 'success');
  } catch (error) {
    console.error('assignExitCase error', error);
    UI.notify('Unable to assign exit case. Check console for details.', 'error');
  }
  },

  editExitCase(index) {
    const exitCase = State.exitCases[index];
    if (!exitCase) return;
    
    this.pendingExitEditIndex = index;
    
    // Load into form for editing
    DOM.exitLecturerName.value = exitCase.lecturerName;
    DOM.exitLecturerSurname.value = exitCase.lecturerSurname || '';
    DOM.exitPersalNo.value = exitCase.persalNo;
    if (DOM.exitIdNumber) DOM.exitIdNumber.value = exitCase.lecturerIdNumber || '';
    DOM.exitType.value = exitCase.exitType;
    DOM.exitDateApplicationReceived.value = exitCase.dateApplicationReceived;
    DOM.exitTerminationDate.value = exitCase.terminationDate;
    DOM.exitDateTermPersal.value = exitCase.dateTermPersal;
    DOM.exitAssignedTo.value = exitCase.assignedTo;
    DOM.exitDateAllocated.value = exitCase.dateAllocated;
    
    if (DOM.exitAssignBtn) {
      DOM.exitAssignBtn.textContent = 'Save Changes';
    }
    
    // Scroll to form
    DOM.exitLecturerName.focus();
  },

  onExitDateChange(e) {
    const idx = Number(e.target.dataset.idx);
    const field = e.target.dataset.field;
    const value = e.target.value;
    const exitCase = State.exitCases[idx];
    
    if (!exitCase) return;

    const shouldConfirm = field !== 'asdDateSigned' && field !== 'asdDateOut';
    if (shouldConfirm) {
      const confirmed = confirm(`Are you sure you want to save this date? Confirm & Cancel`);
      if (!confirmed) {
        e.target.value = exitCase.table2?.[field] || '';
        return;
      }
    }

    exitCase.table2 = exitCase.table2 || {};
    exitCase.table2[field] = value;
    Storage.save();
    Audit.log('Exit date updated', exitCase.lecturerName, `${field}: ${value}`);
    Render.renderExitManagement();
  },

  updateExitPcmStatus(idx, status) {
    const exitCase = State.exitCases[idx];
    if (!exitCase) return;
    
    exitCase.table2 = exitCase.table2 || {};
    exitCase.table2.pcmStatus = status;
    Storage.save();
    Audit.log('PCM Status updated', exitCase.lecturerName, `Status: ${status}`);
    Render.renderExitManagement();
  },

  updateExitRemarks(idx, remarks) {
    const exitCase = State.exitCases[idx];
    if (!exitCase) return;
    
    exitCase.table2 = exitCase.table2 || {};
    exitCase.table2.remarks = remarks;
    Storage.save();
    Audit.log('Remarks updated', exitCase.lecturerName, `Remarks: ${remarks.substring(0, 50)}...`);
  },

  updateExitAction(idx, action) {
    const exitCase = State.exitCases[idx];
    if (!exitCase) return;
    
    exitCase.table2 = exitCase.table2 || {};
    exitCase.table2.action = action;

    if (action === 'Escalate') {
      const manager = State.users.find(user => user.role === 'Manager');
      exitCase.table2.status = 'Escalated';
      if (manager) {
        exitCase.assignedTo = manager.name;
        State.notifications = State.notifications || [];
        State.notifications.push({
          to: manager.name,
          message: `Exit case escalated: ${exitCase.lecturerName} ${exitCase.lecturerSurname || ''}`.trim(),
          timestamp: new Date().toLocaleString(),
          read: false,
          caseNo: exitCase.no
        });
        Render.renderNotifications();
      }
      Audit.log('Exit case escalated', exitCase.lecturerName, `Escalated to manager ${manager?.name || 'Manager'}`);
    } else if (action === 'Resolved') {
      exitCase.table2.status = 'Resolved';
      Audit.log('Exit case resolved', exitCase.lecturerName, 'Moved to archive');
    }

    Storage.save();
    Render.renderExitManagement();
  },

  openExitUploadModal(idx) {
    const exitCase = State.exitCases[idx];
    if (!exitCase) return;
    
    this.currentExitUploadIndex = idx;
    const modalName = document.getElementById('upload-modal-name');
    if (modalName) modalName.textContent = exitCase.lecturerName;
    
    // populate attachments list
    if (DOM.exitDocList) {
      const attachments = exitCase.attachments || {};
      const sections = Object.keys(attachments).map(docType => {
        const files = attachments[docType] || [];
        if (!files.length) return '';
        return `
          <div class="exit-doc-group">
            <h5>${docType} (${files.length})</h5>
            ${files.map((f, i) => `
              <div class="exit-doc-item">
                <div>${f.name} <small style="color:#666;">(${f.uploadedAt})</small></div>
                <div>
                  <button data-action="view-exit-attachment" data-idx="${idx}" data-doc-type="${docType}" data-file-index="${i}">View</button>
                  <button data-action="delete-exit-attachment" data-idx="${idx}" data-doc-type="${docType}" data-file-index="${i}">Delete</button>
                </div>
              </div>
            `).join('')}
          </div>
        `;
      }).join('');
      DOM.exitDocList.innerHTML = sections || '<div class="exit-doc-list"><em>No attachments yet.</em></div>';
    }

    DOM.uploadDocsModal.classList.remove('hidden');
  },

  openExitAttachments(idx) {
    const exitCase = State.exitCases[idx];
    if (!exitCase) return;
    const modalHtml = Object.keys(exitCase.attachments || {}).map(docType => {
      const files = exitCase.attachments[docType] || [];
      if (!files.length) return '';
      return `
        <h4>${docType} (${files.length})</h4>
        ${files.map((f, i) => `<div style="margin-bottom:8px;"><a href="${f.dataURL}" target="_blank">${f.name}</a> <small>(${f.uploadedAt})</small></div>`).join('')}
      `;
    }).join('');

    UI.openModal(`<div><strong>${exitCase.lecturerName}</strong><div style="margin-top:12px;">${modalHtml || '<em>No attachments</em>'}</div></div>`);
  },

  deleteExitAttachment(idx, docType, fileIndex) {
    const exitCase = State.exitCases[idx];
    if (!exitCase || !exitCase.attachments || !exitCase.attachments[docType]) return;
    if (!confirm('Delete this attachment?')) return;
    exitCase.attachments[docType].splice(fileIndex, 1);
    if (!exitCase.attachments[docType].length) delete exitCase.attachments[docType];
    Storage.save();
    Audit.log('Exit attachment deleted', exitCase.lecturerName, `${docType} file index ${fileIndex}`);
    Render.renderExitManagement();
    if (DOM.exitDocList) this.openExitUploadModal(idx);
  },

  async saveExitUploads() {
    const idx = this.currentExitUploadIndex;
    if (idx === undefined) return;
    
    const exitCase = State.exitCases[idx];
    if (!exitCase) return;

    exitCase.attachments = exitCase.attachments || {};

    const docTypes = [
      'Application Form',
      'ID Copy',
      'Bank Statement',
      'Proof Address',
      'Death Certificate',
      'Medical Incapacity Report',
      'Other'
    ];

    for (const docType of docTypes) {
      const inputs = document.querySelectorAll(`.exit-doc-upload[data-doc-type="${docType}"]`);
      for (const input of inputs) {
        if (input.files && input.files.length) {
          if (!exitCase.attachments[docType]) exitCase.attachments[docType] = [];
          
          for (const file of input.files) {
            const reader = new FileReader();
            reader.onload = () => {
              exitCase.attachments[docType].push({
                name: file.name,
                dataURL: reader.result,
                uploadedAt: new Date().toLocaleString()
              });
            };
            reader.readAsDataURL(file);
          }
        }
      }
    }

    setTimeout(() => {
      Storage.save();
      Audit.log('Exit documents uploaded', exitCase.lecturerName, 'Multiple attachments added');
      DOM.uploadDocsModal.classList.add('hidden');
      Render.renderExitManagement();
      UI.notify('Documents uploaded successfully', 'success');
    }, 500);
  },

  exportExitCases() {
    const dataStr = JSON.stringify(State.exitCases, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `exit-cases-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
    UI.notify('Exit cases exported', 'success');
  }
};

// ============================================================================
// FORM HANDLERS
// ============================================================================

const FormHandlers = {
  init() {
    // Leave form
    const leaveSubmit = document.getElementById('leave-submit');
    if (leaveSubmit) {
      leaveSubmit.addEventListener('click', (e) => this.submitLeaveForm(e));
    }
    
    // Task form
    const taskSubmit = document.getElementById('task-submit');
    if (taskSubmit) {
      taskSubmit.addEventListener('click', (e) => this.submitTaskForm(e));
    }
    
    // Supplier form
    const supplierSubmit = document.getElementById('supplier-submit');
    if (supplierSubmit) {
      supplierSubmit.addEventListener('click', (e) => this.submitSupplierForm(e));
    }
  },
  
  submitLeaveForm(e) {
    e.preventDefault();
    
    const leave = {
      employeeName: document.getElementById('leave-employee')?.value || '',
      employeeId: document.getElementById('leave-id')?.value || '',
      email: document.getElementById('leave-email')?.value || '',
      contactNumber: document.getElementById('leave-contact')?.value || '',
      department: document.getElementById('leave-dept')?.value || '',
      leaveType: document.getElementById('leave-type')?.value || 'Annual',
      startDate: document.getElementById('leave-from')?.value || '',
      endDate: document.getElementById('leave-to')?.value || '',
      reason: document.getElementById('leave-reason')?.value || '',
      status: 'Pending',
      managerComment: '',
      createdAt: new Date().toLocaleString()
    };
    
    State.leaveRequests.push(leave);
    Storage.save();
    Render.renderLeaveRequests();
    document.getElementById('leave-form')?.reset();
    UI.notify('Leave request submitted', 'success');
  },
  
  submitTaskForm(e) {
    e.preventDefault();
    
    const task = {
      title: document.getElementById('task-title')?.value || '',
      assignedTo: document.getElementById('task-assignee')?.value || '',
      managerNotes: document.getElementById('task-manager-notes')?.value || '',
      dueDate: document.getElementById('task-due')?.value || '',
      category: document.getElementById('task-category')?.value || 'General',
      status: 'Pending',
      history: [{
        sender: 'Manager',
        message: 'Task created.',
        time: new Date().toLocaleString()
      }]
    };
    
    State.tasks.push(task);
    Storage.save();
    Render.renderTasks();
    document.getElementById('task-form')?.reset();
    // create notification for assigned staff
    State.notifications = State.notifications || [];
    if (task.assignedTo) {
      State.notifications.push({ to: task.assignedTo, message: `New task assigned: ${task.title}`, timestamp: new Date().toLocaleString(), read: false });
      Storage.save();
      Render.renderNotifications();
    }
    UI.notify('Task created', 'success');
  },
  
  async submitSupplierForm(e) {
    e.preventDefault();

    const attachmentFields = [
      { id: 'supplier-company-certificate', type: 'Company Registration Certificate' },
      { id: 'supplier-director-id-copy', type: 'Director ID Copy' },
      { id: 'supplier-csd-report', type: 'CSD Report' },
      { id: 'supplier-sars-certificate', type: 'SARS Tax Certificate / Pin' },
      { id: 'supplier-other-document', type: 'Other Document' }
    ];

    const attachments = await Promise.all(attachmentFields.flatMap(field => {
      const input = document.getElementById(field.id);
      return input?.files ? Array.from(input.files).map(file => {
        return new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = () => resolve({
            name: file.name,
            type: field.type,
            dataURL: reader.result
          });
          reader.readAsDataURL(file);
        });
      }) : [];
    }));

    const supplier = {
      no: State.suppliers.length + 1,
      companyName: document.getElementById('supplier-name')?.value || '',
      regNo: document.getElementById('supplier-reg')?.value || '',
      directorName: document.getElementById('supplier-director')?.value || '',
      directorId: document.getElementById('supplier-director-id')?.value || '',
      email: document.getElementById('supplier-email')?.value || '',
      phone: document.getElementById('supplier-phone')?.value || '',
      vatNo: document.getElementById('supplier-vat')?.value || '',
      sarsTaxNo: document.getElementById('supplier-sars')?.value || '',
      sarsExpiry: document.getElementById('supplier-sars-expiry')?.value || '',
      status: document.getElementById('supplier-status')?.value || 'Active',
      regDate: document.getElementById('supplier-reg-date')?.value || '',
      remarks: document.getElementById('supplier-remarks')?.value || '',
      attachments,
      selected: false,
      isEditing: false
    };

    if (!supplier.companyName || !supplier.regNo) {
      UI.notify('Please enter company name and registration number', 'error');
      return;
    }

    State.suppliers.push(supplier);
    Storage.save();
    Render.renderSuppliersTable();
    document.getElementById('supplier-form')?.reset();
    if (DOM.notifySupplier) {
      DOM.notifySupplier.innerHTML = State.suppliers.map(s => 
        `<option value="${s.regNo}">${s.companyName}</option>`
      ).join('');
    }
    UI.notify('Service provider added', 'success');
  }
};

// ============================================================================
// INITIALIZATION
// ============================================================================

function init() {
  // Initialize DOM
  DOM.init();
  
  // Load state
  Storage.load();
  
  // Setup handlers
  LoginHandlers.init();
  TabHandlers.init();
  ActionHandlers.init();
  FormHandlers.init();
  
  // Show appropriate view
  if (Auth.isLoggedIn()) {
    UI.showMain();
    Render.renderAll();
  } else {
    UI.showLogin();
  }
}

// Start when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
