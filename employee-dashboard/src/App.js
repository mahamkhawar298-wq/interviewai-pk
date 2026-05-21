import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { 
  Users, Building2, Calendar, Clock, Search, Bell, 
  ChevronDown, Filter, Download, Eye, Heart, Star,
  Moon, Sun, Menu, X, CheckSquare, Plus, Edit3, Trash2,
  AlertCircle, CheckCircle, Info, BarChart3, PieChart, TrendingUp,
  UserPlus, FileText, Activity, Shield, MapPin, Mail, Phone,
  DollarSign, Award, ChevronLeft, ChevronRight, Settings,
  Briefcase, BookOpen, Target, Layers, Share2, Printer,
  LogOut, HelpCircle, User, MoreVertical, Upload, Coffee,
  Umbrella, FileCheck, AlertTriangle, Zap, Send, Clock3
} from 'lucide-react';

function App() {
  // ========== ALL STATE ==========
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  
  // Filters
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');
  
  // Modals
  const [showEmployeeDetail, setShowEmployeeDetail] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);
  const [showAddEmployee, setShowAddEmployee] = useState(false);
  const [showEditEmployee, setShowEditEmployee] = useState(null);
  const [showProfileSettings, setShowProfileSettings] = useState(false);
  
  // Employee Management
  const [selectedEmployees, setSelectedEmployees] = useState(new Set());
  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem('hrFavorites')) || []; }
    catch { return []; }
  });
  
  // UI State
  const [darkMode, setDarkMode] = useState(() => {
    try { return JSON.parse(localStorage.getItem('hrDarkMode')) || false; }
    catch { return false; }
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  
  // Attendance State
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [attendanceFilter, setAttendanceFilter] = useState('today');
  const [showMarkAttendance, setShowMarkAttendance] = useState(false);
  const [selectedAttendanceEmployee, setSelectedAttendanceEmployee] = useState('');
  const [attendanceStatus, setAttendanceStatus] = useState('Present');
  const [attendanceNote, setAttendanceNote] = useState('');
  
  // Leave State
  const [leaveRequests, setLeaveRequests] = useState([]);
  const [showLeaveForm, setShowLeaveForm] = useState(false);
  const [leaveFilter, setLeaveFilter] = useState('all');
  const [newLeaveRequest, setNewLeaveRequest] = useState({
    employeeId: '', leaveType: 'Sick Leave', fromDate: '', toDate: '', reason: ''
  });
  
  // Performance State
  const [performanceReviews, setPerformanceReviews] = useState([]);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({
    employeeId: '', reviewType: 'Quarterly Review', date: '', reviewer: 'HR Manager', score: '', comments: '', status: 'Scheduled'
  });
  
  // Reports State
  const [reportDateRange, setReportDateRange] = useState('month');
  
  // Add Employee Form State
  const [newEmployee, setNewEmployee] = useState({
    name: '', email: '', phone: '', department: '', role: '',
    location: '', status: 'Active', salary: '', joinDate: ''
  });

  const itemsPerPage = 8;
  const notificationRef = useRef(null);
  const profileMenuRef = useRef(null);

  // ========== DATA DEPARTMENTS ETC ==========
  const departments = ['Engineering', 'Product', 'Design', 'Marketing', 'Sales', 'HR', 'Finance', 'Operations', 'Customer Success'];
  const locations = ['San Francisco, CA', 'New York, NY', 'Austin, TX', 'Seattle, WA', 'Miami, FL', 'Portland, OR', 'Chicago, IL', 'Remote'];
  const statuses = ['Active', 'On Leave', 'Probation', 'Contract', 'Notice Period'];
  const roles = ['Software Engineer', 'Product Manager', 'UX Designer', 'Marketing Manager', 'Sales Representative', 'HR Manager', 'Financial Analyst', 'DevOps Engineer', 'Data Scientist', 'Team Lead', 'Operations Manager'];
  const leaveTypes = ['Sick Leave', 'Vacation', 'Personal Leave', 'Maternity Leave', 'Paternity Leave', 'Bereavement Leave', 'Study Leave'];
  const reviewTypes = ['Quarterly Review', 'Annual Review', 'Probation Review', 'Mid-Year Review', 'Project Review'];

  // ========== INITIALIZE ALL DATA ==========
  useEffect(() => {
    setTimeout(() => {
      // Generate Employees
      const baseEmployees = [
        { id: 1, name: "Alex Johnson", email: "alex.j@company.com", phone: "+1 (555) 111-0001", avatar: "https://i.pravatar.cc/150?u=1", department: "Engineering", role: "Senior Software Engineer", location: "San Francisco, CA", status: "Active", joinDate: "2019-03-15", salary: 145000, manager: "Sarah Wilson", team: "Frontend", skills: ["React", "TypeScript", "Node.js", "AWS"], experience: "8 years", education: "M.S. Computer Science - Stanford", performance: 4.8, projectsCompleted: 23, leavesTaken: 12, attendance: 95, emergencyContact: "Maria Johnson - +1 (555) 999-0001", bankDetails: "****4521" },
        { id: 2, name: "Sarah Wilson", email: "sarah.w@company.com", phone: "+1 (555) 111-0002", avatar: "https://i.pravatar.cc/150?u=2", department: "Engineering", role: "Engineering Manager", location: "San Francisco, CA", status: "Active", joinDate: "2018-01-10", salary: 185000, manager: "CTO", team: "Engineering", skills: ["Leadership", "System Design", "Agile"], experience: "12 years", education: "M.S. Software Engineering - MIT", performance: 4.9, projectsCompleted: 45, leavesTaken: 8, attendance: 98, emergencyContact: "Tom Wilson - +1 (555) 999-0002", bankDetails: "****7854" },
        { id: 3, name: "Mike Chen", email: "mike.c@company.com", phone: "+1 (555) 111-0003", avatar: "https://i.pravatar.cc/150?u=3", department: "Product", role: "Product Manager", location: "New York, NY", status: "Active", joinDate: "2020-06-01", salary: 135000, manager: "VP Product", team: "Product", skills: ["Product Strategy", "Agile", "Data Analysis"], experience: "6 years", education: "MBA - Columbia University", performance: 4.5, projectsCompleted: 15, leavesTaken: 5, attendance: 92, emergencyContact: "Lisa Chen - +1 (555) 999-0003", bankDetails: "****9632" },
        { id: 4, name: "Emily Davis", email: "emily.d@company.com", phone: "+1 (555) 111-0004", avatar: "https://i.pravatar.cc/150?u=4", department: "Design", role: "UX Design Lead", location: "Austin, TX", status: "On Leave", joinDate: "2019-07-15", salary: 140000, manager: "Creative Director", team: "Design", skills: ["UI/UX", "Figma", "User Research"], experience: "9 years", education: "M.F.A. Design - RISD", performance: 4.7, projectsCompleted: 28, leavesTaken: 15, attendance: 90, emergencyContact: "James Davis - +1 (555) 999-0004", bankDetails: "****7412" },
        { id: 5, name: "David Brown", email: "david.b@company.com", phone: "+1 (555) 111-0005", avatar: "https://i.pravatar.cc/150?u=5", department: "Marketing", role: "Marketing Manager", location: "Chicago, IL", status: "Active", joinDate: "2020-01-20", salary: 125000, manager: "CMO", team: "Marketing", skills: ["Digital Marketing", "SEO", "Content"], experience: "7 years", education: "B.A. Marketing - NYU", performance: 4.3, projectsCompleted: 18, leavesTaken: 20, attendance: 85, emergencyContact: "Rachel Brown - +1 (555) 999-0005", bankDetails: "****3589" },
      ];

      const extraNames = [
        "Jennifer Taylor", "Robert Anderson", "Lisa Martinez", "Kevin Thompson",
        "Amanda Garcia", "Chris Robinson", "Michelle Lee", "Daniel Harris",
        "Jessica Clark", "Ryan Lewis", "Stephanie Walker", "Andrew Hall",
        "Nicole Allen", "Brandon Young", "Heather King", "Matthew Wright",
        "Kimberly Scott", "Joshua Green", "Rachel Adams", "Tyler Baker"
      ];

      const extraEmployees = extraNames.map((name, index) => ({
        id: index + 6,
        name,
        email: `${name.toLowerCase().replace(/ /g, '.')}@company.com`,
        phone: `+1 (555) 111-${String(index + 6).padStart(4, '0')}`,
        avatar: `https://i.pravatar.cc/150?u=${index + 6}`,
        department: departments[Math.floor(Math.random() * departments.length)],
        role: roles[Math.floor(Math.random() * roles.length)],
        location: locations[Math.floor(Math.random() * locations.length)],
        status: statuses[Math.floor(Math.random() * statuses.length)],
        joinDate: `20${Math.floor(Math.random() * 5) + 19}-${String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')}-${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}`,
        salary: Math.floor(Math.random() * 100000) + 80000,
        manager: ["Sarah Wilson", "VP Product", "Creative Director", "CMO", "CTO"][Math.floor(Math.random() * 5)],
        team: "Team Alpha",
        skills: [["React", "Python"], ["Figma", "Adobe"], ["Agile", "Scrum"]][Math.floor(Math.random() * 3)],
        experience: `${Math.floor(Math.random() * 15) + 1} years`,
        education: "Bachelor's Degree",
        performance: (Math.random() * 2 + 3).toFixed(1),
        projectsCompleted: Math.floor(Math.random() * 50) + 5,
        leavesTaken: Math.floor(Math.random() * 30),
        attendance: Math.floor(Math.random() * 20) + 80,
        emergencyContact: `Emergency Contact - +1 (555) 999-${String(index + 6).padStart(4, '0')}`,
        bankDetails: `****${Math.floor(Math.random() * 9000) + 1000}`
      }));

      const allEmployees = [...baseEmployees, ...extraEmployees];
      setEmployees(allEmployees);

      // Generate Attendance Records
      const today = new Date().toISOString().split('T')[0];
      const attendanceData = allEmployees.slice(0, 15).map(emp => ({
        id: Date.now() + Math.random(),
        employeeId: emp.id,
        employeeName: emp.name,
        employeeAvatar: emp.avatar,
        date: today,
        checkIn: `${Math.floor(Math.random() * 2) + 8}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')} AM`,
        checkOut: `${Math.floor(Math.random() * 2) + 5}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')} PM`,
        status: Math.random() > 0.15 ? 'Present' : Math.random() > 0.5 ? 'Late' : 'Absent',
        totalHours: 8,
        note: ''
      }));
      setAttendanceRecords(attendanceData);

      // Generate Leave Requests
      const leaveData = [
        { id: 1, employeeId: 4, employeeName: "Emily Davis", employeeAvatar: "https://i.pravatar.cc/150?u=4", leaveType: 'Sick Leave', fromDate: '2024-12-15', toDate: '2024-12-17', days: 3, status: 'Approved', reason: 'Medical appointment', appliedOn: '2024-12-10' },
        { id: 2, employeeId: 8, employeeName: "Michelle Lee", employeeAvatar: "https://i.pravatar.cc/150?u=8", leaveType: 'Vacation', fromDate: '2024-12-20', toDate: '2024-12-25', days: 6, status: 'Pending', reason: 'Family vacation', appliedOn: '2024-12-05' },
        { id: 3, employeeId: 12, employeeName: "Andrew Hall", employeeAvatar: "https://i.pravatar.cc/150?u=12", leaveType: 'Personal Leave', fromDate: '2024-12-18', toDate: '2024-12-18', days: 1, status: 'Pending', reason: 'Personal errand', appliedOn: '2024-12-16' },
        { id: 4, employeeId: 1, employeeName: "Alex Johnson", employeeAvatar: "https://i.pravatar.cc/150?u=1", leaveType: 'Vacation', fromDate: '2024-12-22', toDate: '2024-12-28', days: 7, status: 'Approved', reason: 'Year end vacation', appliedOn: '2024-11-20' },
        { id: 5, employeeId: 5, employeeName: "David Brown", employeeAvatar: "https://i.pravatar.cc/150?u=5", leaveType: 'Sick Leave', fromDate: '2024-12-19', toDate: '2024-12-20', days: 2, status: 'Rejected', reason: 'Not feeling well', appliedOn: '2024-12-18' }
      ];
      setLeaveRequests(leaveData);

      // Generate Performance Reviews
      const reviewData = [
        { id: 1, employeeId: 1, employeeName: "Alex Johnson", employeeAvatar: "https://i.pravatar.cc/150?u=1", reviewType: 'Annual Review', date: '2024-12-15', score: 4.8, reviewer: "Sarah Wilson", status: 'Completed', comments: "Outstanding performance. Exceeds expectations in all areas." },
        { id: 2, employeeId: 3, employeeName: "Mike Chen", employeeAvatar: "https://i.pravatar.cc/150?u=3", reviewType: 'Quarterly Review', date: '2024-12-10', score: 4.5, reviewer: "Sarah Wilson", status: 'Completed', comments: "Strong product management skills." },
        { id: 3, employeeId: 5, employeeName: "David Brown", employeeAvatar: "https://i.pravatar.cc/150?u=5", reviewType: 'Annual Review', date: '2025-01-05', score: null, reviewer: "CMO", status: 'Scheduled', comments: "Review pending" },
        { id: 4, employeeId: 7, employeeName: "Jennifer Taylor", employeeAvatar: "https://i.pravatar.cc/150?u=7", reviewType: 'Probation Review', date: '2025-01-15', score: null, reviewer: "HR Manager", status: 'Scheduled', comments: "Probation period ending" },
        { id: 5, employeeId: 2, employeeName: "Sarah Wilson", employeeAvatar: "https://i.pravatar.cc/150?u=2", reviewType: 'Annual Review', date: '2024-11-20', score: 4.9, reviewer: "CTO", status: 'Completed', comments: "Exceptional leadership." },
      ];
      setPerformanceReviews(reviewData);
      
      setLoading(false);
      addNotification('System Ready', 'All data loaded successfully!', 'success');
    }, 800);
  }, []);

  // ========== LOCAL STORAGE ==========
  useEffect(() => { localStorage.setItem('hrFavorites', JSON.stringify(favorites)); }, [favorites]);
  useEffect(() => { localStorage.setItem('hrDarkMode', JSON.stringify(darkMode)); }, [darkMode]);

  // ========== DEBOUNCED SEARCH ==========
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchTerm), 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  // ========== CLICK OUTSIDE ==========
  useEffect(() => {
    const handleClick = (e) => {
      if (notificationRef.current && !notificationRef.current.contains(e.target)) setShowNotifications(false);
      if (profileMenuRef.current && !profileMenuRef.current.contains(e.target)) setShowProfileMenu(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  // ========== NOTIFICATIONS ==========
  const addNotification = useCallback((title, message, type = 'info') => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, title, message, type, time: new Date().toLocaleTimeString() }]);
    setTimeout(() => setNotifications(prev => prev.filter(n => n.id !== id)), 5000);
  }, []);

  // ========== COMPUTED VALUES ==========
  const filteredEmployees = useMemo(() => {
    let result = [...employees];
    if (debouncedSearch) {
      const s = debouncedSearch.toLowerCase();
      result = result.filter(e => e.name.toLowerCase().includes(s) || e.email.toLowerCase().includes(s) || e.department.toLowerCase().includes(s) || e.role.toLowerCase().includes(s));
    }
    if (selectedDepartment !== 'all') result = result.filter(e => e.department === selectedDepartment);
    if (selectedStatus !== 'all') result = result.filter(e => e.status === selectedStatus);
    if (selectedLocation !== 'all') result = result.filter(e => e.location === selectedLocation);
    result.sort((a, b) => {
      const aVal = a[sortConfig.key];
      const bVal = b[sortConfig.key];
      if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
    return result;
  }, [employees, debouncedSearch, selectedDepartment, selectedStatus, selectedLocation, sortConfig]);

  const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage);
  const paginatedEmployees = filteredEmployees.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const analytics = useMemo(() => ({
    total: employees.length,
    active: employees.filter(e => e.status === 'Active').length,
    onLeave: employees.filter(e => e.status === 'On Leave').length,
    avgPerformance: (employees.reduce((sum, e) => sum + parseFloat(e.performance || 0), 0) / employees.length).toFixed(1),
    totalSalary: employees.reduce((sum, e) => sum + (e.salary || 0), 0),
    attendanceRate: 94,
    pendingLeaves: leaveRequests.filter(l => l.status === 'Pending').length,
    pendingReviews: performanceReviews.filter(r => r.status === 'Scheduled').length,
    avgSalary: Math.round(employees.reduce((sum, e) => sum + (e.salary || 0), 0) / employees.length),
    totalProjects: employees.reduce((sum, e) => sum + (e.projectsCompleted || 0), 0),
  }), [employees, leaveRequests, performanceReviews]);

  const departmentDistribution = useMemo(() => {
    const dist = {};
    departments.forEach(dept => { dist[dept] = employees.filter(e => e.department === dept).length; });
    return dist;
  }, [employees]);

  // ========== ATTENDANCE ACTIONS ==========
  const handleMarkAttendance = () => {
    if (!selectedAttendanceEmployee) {
      addNotification('Error', 'Please select an employee', 'error');
      return;
    }
    const emp = employees.find(e => e.id === parseInt(selectedAttendanceEmployee));
    if (!emp) return;
    
    const today = new Date().toISOString().split('T')[0];
    const now = new Date();
    const hours = now.getHours();
    const mins = now.getMinutes();
    const timeStr = `${hours > 12 ? hours - 12 : hours}:${String(mins).padStart(2, '0')} ${hours >= 12 ? 'PM' : 'AM'}`;
    
    const newRecord = {
      id: Date.now(),
      employeeId: emp.id,
      employeeName: emp.name,
      employeeAvatar: emp.avatar,
      date: today,
      checkIn: attendanceStatus !== 'Absent' ? timeStr : '--',
      checkOut: '--',
      status: attendanceStatus,
      totalHours: 0,
      note: attendanceNote
    };
    
    setAttendanceRecords(prev => [newRecord, ...prev]);
    setShowMarkAttendance(false);
    setSelectedAttendanceEmployee('');
    setAttendanceStatus('Present');
    setAttendanceNote('');
    addNotification('Attendance Marked', `${emp.name} marked as ${attendanceStatus}`, 'success');
  };

  // ========== LEAVE ACTIONS ==========
  const handleSubmitLeaveRequest = () => {
    if (!newLeaveRequest.employeeId || !newLeaveRequest.fromDate || !newLeaveRequest.toDate) {
      addNotification('Error', 'Please fill all required fields', 'error');
      return;
    }
    
    const emp = employees.find(e => e.id === parseInt(newLeaveRequest.employeeId));
    if (!emp) return;
    
    const from = new Date(newLeaveRequest.fromDate);
    const to = new Date(newLeaveRequest.toDate);
    const days = Math.ceil((to - from) / (1000 * 60 * 60 * 24)) + 1;
    
    const newRequest = {
      id: Date.now(),
      employeeId: emp.id,
      employeeName: emp.name,
      employeeAvatar: emp.avatar,
      leaveType: newLeaveRequest.leaveType,
      fromDate: newLeaveRequest.fromDate,
      toDate: newLeaveRequest.toDate,
      days: days,
      status: 'Pending',
      reason: newLeaveRequest.reason,
      appliedOn: new Date().toISOString().split('T')[0]
    };
    
    setLeaveRequests(prev => [newRequest, ...prev]);
    setShowLeaveForm(false);
    setNewLeaveRequest({ employeeId: '', leaveType: 'Sick Leave', fromDate: '', toDate: '', reason: '' });
    addNotification('Leave Request Submitted', `${emp.name} - ${days} days ${newLeaveRequest.leaveType}`, 'success');
  };

  const handleApproveLeave = (id) => {
    setLeaveRequests(prev => prev.map(l => l.id === id ? { ...l, status: 'Approved' } : l));
    addNotification('Approved', 'Leave request has been approved', 'success');
  };

  const handleRejectLeave = (id) => {
    setLeaveRequests(prev => prev.map(l => l.id === id ? { ...l, status: 'Rejected' } : l));
    addNotification('Rejected', 'Leave request has been rejected', 'info');
  };

  // ========== PERFORMANCE ACTIONS ==========
  const handleSubmitReview = () => {
    if (!newReview.employeeId || !newReview.date) {
      addNotification('Error', 'Please fill all required fields', 'error');
      return;
    }
    
    const emp = employees.find(e => e.id === parseInt(newReview.employeeId));
    if (!emp) return;
    
    const review = {
      id: Date.now(),
      employeeId: emp.id,
      employeeName: emp.name,
      employeeAvatar: emp.avatar,
      reviewType: newReview.reviewType,
      date: newReview.date,
      score: newReview.score ? parseFloat(newReview.score) : null,
      reviewer: newReview.reviewer,
      status: newReview.status,
      comments: newReview.comments
    };
    
    setPerformanceReviews(prev => [review, ...prev]);
    setShowReviewForm(false);
    setNewReview({ employeeId: '', reviewType: 'Quarterly Review', date: '', reviewer: 'HR Manager', score: '', comments: '', status: 'Scheduled' });
    
    // Update employee performance if score provided
    if (newReview.score) {
      setEmployees(prev => prev.map(e => 
        e.id === emp.id ? { ...e, performance: parseFloat(newReview.score) } : e
      ));
    }
    
    addNotification('Review Submitted', `${emp.name} - ${newReview.reviewType}`, 'success');
  };

  // ========== OTHER ACTIONS ==========
  const handleAddEmployee = () => {
    if (!newEmployee.name || !newEmployee.email) {
      addNotification('Error', 'Please fill all required fields', 'error');
      return;
    }
    const newEmp = {
      ...newEmployee,
      id: Date.now(),
      avatar: `https://i.pravatar.cc/150?u=${Date.now()}`,
      salary: parseInt(newEmployee.salary) || 80000,
      performance: 0,
      projectsCompleted: 0,
      leavesTaken: 0,
      attendance: 100,
      manager: 'Sarah Wilson',
      team: 'New Team',
      skills: ['New Skill'],
      experience: '0 years',
      education: "Bachelor's Degree",
      emergencyContact: 'N/A',
      bankDetails: '****0000',
      status: newEmployee.status || 'Active'
    };
    setEmployees(prev => [...prev, newEmp]);
    setShowAddEmployee(false);
    setNewEmployee({ name: '', email: '', phone: '', department: '', role: '', location: '', status: 'Active', salary: '', joinDate: '' });
    addNotification('Success', `${newEmp.name} added successfully!`, 'success');
  };

  const handleDeleteEmployee = (id) => {
    const emp = employees.find(e => e.id === id);
    setEmployees(prev => prev.filter(e => e.id !== id));
    setShowDeleteConfirm(null);
    addNotification('Deleted', `${emp?.name || 'Employee'} removed from system`, 'success');
  };

  const handleExport = (type) => {
    if (type === 'employees') {
      const headers = ['Name,Email,Department,Role,Location,Status,Salary'];
      const rows = employees.map(e => `${e.name},${e.email},${e.department},${e.role},${e.location},${e.status},${e.salary}`);
      const csv = [...headers, ...rows].join('\n');
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = 'employees.csv'; a.click();
      addNotification('Export Ready', 'CSV file downloaded', 'success');
    } else {
      window.print();
    }
  };

  const toggleFavorite = (id) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
  };

  const handleProfileAction = (action) => {
    setShowProfileMenu(false);
    switch(action) {
      case 'profile': setShowProfileSettings(true); break;
      case 'logout': addNotification('Logged Out', 'You have been logged out successfully', 'info'); break;
      case 'help': addNotification('Help', 'Contact support@hrmspro.com', 'info'); break;
      case 'settings': setShowProfileSettings(true); break;
    }
  };

  // ========== THEME ==========
  const t = {
    bg: darkMode ? '#0f172a' : '#f1f5f9',
    surface: darkMode ? '#1e293b' : '#ffffff',
    surfaceHover: darkMode ? '#334155' : '#f8fafc',
    sidebar: darkMode ? '#0b1120' : '#1e293b',
    text: darkMode ? '#f1f5f9' : '#1e293b',
    textSecondary: darkMode ? '#94a3b8' : '#64748b',
    border: darkMode ? '#334155' : '#e2e8f0',
    primary: '#3b82f6',
    success: '#10b981',
    warning: '#f59e0b',
    danger: '#ef4444',
    purple: '#8b5cf6',
    pink: '#ec4899',
    gradient: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 50%, #06b6d4 100%)',
    shadow: darkMode ? '0 4px 6px rgba(0,0,0,0.3)' : '0 1px 3px rgba(0,0,0,0.1)',
    shadowLg: darkMode ? '0 10px 25px rgba(0,0,0,0.4)' : '0 10px 25px rgba(0,0,0,0.1)',
  };

  // ========== NOTIFICATION TOAST ==========
  const NotificationToast = () => (
    <div style={{ position: 'fixed', top: '20px', right: '20px', zIndex: 9999, display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {notifications.map(notif => (
        <div key={notif.id} style={{
          background: t.surface, padding: '16px', borderRadius: '12px',
          border: `1px solid ${t.border}`, boxShadow: t.shadowLg,
          display: 'flex', gap: '12px', alignItems: 'start', minWidth: '320px',
          animation: 'slideIn 0.3s ease'
        }}>
          {notif.type === 'success' ? <CheckCircle size={20} color={t.success} /> :
           notif.type === 'error' ? <AlertCircle size={20} color={t.danger} /> :
           <Info size={20} color={t.primary} />}
          <div style={{ flex: 1 }}>
            <p style={{ fontWeight: '600', fontSize: '14px', marginBottom: '2px' }}>{notif.title}</p>
            <p style={{ fontSize: '12px', color: t.textSecondary }}>{notif.message}</p>
          </div>
          <button onClick={() => setNotifications(prev => prev.filter(n => n.id !== notif.id))} 
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: t.textSecondary }}>
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );

  // ========== RENDER SECTIONS ==========
  const renderDashboard = () => (
    <>
      {/* Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '24px' }}>
        {[
          { icon: Users, label: 'Total Employees', value: analytics.total, change: '+12%', color: t.primary },
          { icon: UserPlus, label: 'Active Now', value: analytics.active, change: `${Math.round(analytics.active/analytics.total*100)}%`, color: t.success },
          { icon: Clock, label: 'On Leave', value: analytics.onLeave, change: `${analytics.onLeave} today`, color: t.warning },
          { icon: TrendingUp, label: 'Avg Performance', value: analytics.avgPerformance, change: '⭐', color: t.purple },
          { icon: DollarSign, label: 'Avg Salary', value: `$${(analytics.avgSalary/1000).toFixed(0)}k`, color: '#ec4899' },
          { icon: Briefcase, label: 'Total Projects', value: analytics.totalProjects, color: '#06b6d4' },
        ].map((stat, i) => (
          <div key={i} style={{ background: t.surface, borderRadius: '16px', padding: '20px', border: `1px solid ${t.border}`, boxShadow: t.shadow }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: `${stat.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <stat.icon size={22} color={stat.color} />
              </div>
              <span style={{ background: `${stat.color}15`, color: stat.color, padding: '2px 10px', borderRadius: '8px', fontSize: '11px', fontWeight: '600' }}>{stat.change}</span>
            </div>
            <h3 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '2px' }}>{stat.value}</h3>
            <p style={{ color: t.textSecondary, fontSize: '12px' }}>{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Charts & Quick Actions */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '16px', marginBottom: '24px' }}>
        <div style={{ background: t.surface, borderRadius: '16px', padding: '24px', border: `1px solid ${t.border}`, boxShadow: t.shadow }}>
          <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <PieChart size={18} color={t.primary} /> Department Distribution
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {Object.entries(departmentDistribution).map(([dept, count], i) => {
              const percentage = ((count / employees.length) * 100).toFixed(1);
              const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4'];
              return (
                <div key={dept}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '12px' }}>
                    <span style={{ fontWeight: '500' }}>{dept}</span>
                    <span style={{ color: t.textSecondary }}>{count} ({percentage}%)</span>
                  </div>
                  <div style={{ height: '6px', background: t.border, borderRadius: '3px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${percentage}%`, background: colors[i % colors.length], borderRadius: '3px' }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Actions */}
        <div style={{ background: t.surface, borderRadius: '16px', padding: '24px', border: `1px solid ${t.border}`, boxShadow: t.shadow }}>
          <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '20px' }}>⚡ Quick Actions</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            {[
              { icon: UserPlus, label: 'Add Employee', action: () => setShowAddEmployee(true), color: t.primary },
              { icon: Clock3, label: 'Mark Attendance', action: () => setShowMarkAttendance(true), color: t.success },
              { icon: Umbrella, label: 'New Leave', action: () => setShowLeaveForm(true), color: t.warning },
              { icon: FileText, label: 'Add Review', action: () => setShowReviewForm(true), color: t.purple },
              { icon: TrendingUp, label: 'Performance', action: () => setActiveTab('performance'), color: t.pink },
              { icon: Users, label: 'All Employees', action: () => setActiveTab('employees'), color: '#06b6d4' },
            ].map((item, i) => (
              <button key={i} onClick={item.action} style={{
                padding: '14px 10px', borderRadius: '12px', border: `1px solid ${t.border}`,
                background: t.surfaceHover, cursor: 'pointer', color: t.text, 
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
                transition: 'all 0.2s'
              }}>
                <item.icon size={22} color={item.color} />
                <span style={{ fontSize: '11px', fontWeight: '600' }}>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Leave Requests & Attendance Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        <div style={{ background: t.surface, borderRadius: '16px', padding: '20px', border: `1px solid ${t.border}`, boxShadow: t.shadow }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '15px', fontWeight: '600' }}>📋 Pending Leave Requests</h3>
            <button onClick={() => setActiveTab('leaves')} style={{ background: 'none', border: 'none', color: t.primary, cursor: 'pointer', fontSize: '12px', fontWeight: '600' }}>View All</button>
          </div>
          {leaveRequests.filter(l => l.status === 'Pending').slice(0, 3).map(req => (
            <div key={req.id} style={{ padding: '12px', borderRadius: '10px', background: t.surfaceHover, border: `1px solid ${t.border}`, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <img src={req.employeeAvatar} alt="" style={{ width: '32px', height: '32px', borderRadius: '50%' }} />
              <div style={{ flex: 1 }}>
                <p style={{ fontWeight: '600', fontSize: '13px' }}>{req.employeeName}</p>
                <p style={{ fontSize: '11px', color: t.textSecondary }}>{req.leaveType} · {req.days} days</p>
              </div>
              <div style={{ display: 'flex', gap: '4px' }}>
                <button onClick={() => handleApproveLeave(req.id)} style={{ padding: '4px 10px', borderRadius: '6px', border: 'none', background: t.success, color: 'white', cursor: 'pointer', fontSize: '11px', fontWeight: '600' }}>Approve</button>
                <button onClick={() => handleRejectLeave(req.id)} style={{ padding: '4px 10px', borderRadius: '6px', border: 'none', background: t.danger, color: 'white', cursor: 'pointer', fontSize: '11px', fontWeight: '600' }}>Reject</button>
              </div>
            </div>
          ))}
        </div>

        <div style={{ background: t.surface, borderRadius: '16px', padding: '20px', border: `1px solid ${t.border}`, boxShadow: t.shadow }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '15px', fontWeight: '600' }}>⏰ Today's Attendance</h3>
            <button onClick={() => setActiveTab('attendance')} style={{ background: 'none', border: 'none', color: t.primary, cursor: 'pointer', fontSize: '12px', fontWeight: '600' }}>View All</button>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-around', textAlign: 'center' }}>
            {[
              { label: 'Present', value: Math.floor(employees.length * 0.88), color: '#10b981' },
              { label: 'Absent', value: Math.floor(employees.length * 0.05), color: '#ef4444' },
              { label: 'Late', value: Math.floor(employees.length * 0.07), color: '#f59e0b' }
            ].map((item, i) => (
              <div key={i}>
                <div style={{ width: '70px', height: '70px', borderRadius: '50%', border: `4px solid ${item.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px' }}>
                  <span style={{ fontSize: '22px', fontWeight: '700', color: item.color }}>{item.value}</span>
                </div>
                <p style={{ fontSize: '12px', fontWeight: '500' }}>{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );

  const renderEmployees = () => (
    <>
      <div style={{ background: t.surface, borderRadius: '16px', padding: '16px', marginBottom: '16px', border: `1px solid ${t.border}`, boxShadow: t.shadow }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center', marginBottom: selectedEmployees.size > 0 ? '12px' : '0' }}>
          <select value={selectedDepartment} onChange={e => setSelectedDepartment(e.target.value)} style={{ padding: '8px 12px', borderRadius: '8px', border: `1px solid ${t.border}`, background: t.bg, color: t.text, fontSize: '12px', cursor: 'pointer' }}>
            <option value="all">All Departments</option>
            {departments.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
          <select value={selectedStatus} onChange={e => setSelectedStatus(e.target.value)} style={{ padding: '8px 12px', borderRadius: '8px', border: `1px solid ${t.border}`, background: t.bg, color: t.text, fontSize: '12px', cursor: 'pointer' }}>
            <option value="all">All Statuses</option>
            {statuses.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <select value={selectedLocation} onChange={e => setSelectedLocation(e.target.value)} style={{ padding: '8px 12px', borderRadius: '8px', border: `1px solid ${t.border}`, background: t.bg, color: t.text, fontSize: '12px', cursor: 'pointer' }}>
            <option value="all">All Locations</option>
            {locations.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: '8px' }}>
            <button onClick={() => setShowAddEmployee(true)} style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', background: t.primary, color: 'white', cursor: 'pointer', fontSize: '12px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Plus size={14} /> Add Employee
            </button>
            <button onClick={() => handleExport('employees')} style={{ padding: '8px 16px', borderRadius: '8px', border: `1px solid ${t.border}`, background: 'none', cursor: 'pointer', color: t.text, fontSize: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Download size={14} /> Export
            </button>
          </div>
        </div>
        {selectedEmployees.size > 0 && (
          <div style={{ padding: '10px', borderRadius: '8px', background: t.primary + '10', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <CheckSquare size={14} color={t.primary} />
            <span style={{ fontSize: '12px', fontWeight: '500' }}>{selectedEmployees.size} selected</span>
            <button onClick={() => { setEmployees(prev => prev.filter(e => !selectedEmployees.has(e.id))); setSelectedEmployees(new Set()); addNotification('Deleted', 'Selected employees removed', 'success'); }} style={{ marginLeft: 'auto', padding: '6px 14px', borderRadius: '6px', border: 'none', background: t.danger, color: 'white', cursor: 'pointer', fontSize: '11px' }}>Delete Selected</button>
          </div>
        )}
      </div>

      <div style={{ background: t.surface, borderRadius: '16px', border: `1px solid ${t.border}`, boxShadow: t.shadow, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '900px' }}>
            <thead>
              <tr style={{ background: t.surfaceHover, borderBottom: `2px solid ${t.border}` }}>
                <th style={{ padding: '12px 16px', width: '40px' }}><input type="checkbox" checked={selectedEmployees.size === paginatedEmployees.length && paginatedEmployees.length > 0} onChange={() => { if (selectedEmployees.size === paginatedEmployees.length) setSelectedEmployees(new Set()); else setSelectedEmployees(new Set(paginatedEmployees.map(e => e.id))); }} style={{ cursor: 'pointer' }} /></th>
                <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '11px', fontWeight: '600', color: t.textSecondary, textTransform: 'uppercase', cursor: 'pointer' }} onClick={() => setSortConfig({ key: 'name', direction: sortConfig.key === 'name' && sortConfig.direction === 'asc' ? 'desc' : 'asc' })}>Employee</th>
                <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '11px', fontWeight: '600', color: t.textSecondary, textTransform: 'uppercase' }}>Department</th>
                <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '11px', fontWeight: '600', color: t.textSecondary, textTransform: 'uppercase' }}>Role</th>
                <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '11px', fontWeight: '600', color: t.textSecondary, textTransform: 'uppercase' }}>Status</th>
                <th style={{ padding: '12px 16px', textAlign: 'center', fontSize: '11px', fontWeight: '600', color: t.textSecondary, textTransform: 'uppercase' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedEmployees.map(emp => (
                <tr key={emp.id} style={{ borderBottom: `1px solid ${t.border}` }}>
                  <td style={{ padding: '12px 16px' }}><input type="checkbox" checked={selectedEmployees.has(emp.id)} onChange={() => { const ns = new Set(selectedEmployees); ns.has(emp.id) ? ns.delete(emp.id) : ns.add(emp.id); setSelectedEmployees(ns); }} style={{ cursor: 'pointer' }} /></td>
                  <td style={{ padding: '12px 16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <img src={emp.avatar} alt="" style={{ width: '36px', height: '36px', borderRadius: '50%' }} />
                      <div>
                        <div style={{ fontWeight: '600', fontSize: '13px', cursor: 'pointer' }} onClick={() => setShowEmployeeDetail(emp)}>{emp.name}</div>
                        <div style={{ fontSize: '11px', color: t.textSecondary }}>{emp.email}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '12px 16px' }}><span style={{ padding: '2px 10px', borderRadius: '10px', background: t.primary + '10', color: t.primary, fontSize: '11px' }}>{emp.department}</span></td>
                  <td style={{ padding: '12px 16px', fontSize: '12px' }}>{emp.role}</td>
                  <td style={{ padding: '12px 16px' }}><span style={{ padding: '2px 10px', borderRadius: '10px', fontSize: '10px', fontWeight: '600', background: emp.status === 'Active' ? '#d1fae5' : '#fef3c7', color: emp.status === 'Active' ? '#059669' : '#d97706' }}>{emp.status}</span></td>
                  <td style={{ padding: '12px 16px' }}>
                    <div style={{ display: 'flex', gap: '2px', justifyContent: 'center' }}>
                      <button onClick={() => setShowEmployeeDetail(emp)} style={{ padding: '5px', borderRadius: '4px', border: 'none', background: 'none', cursor: 'pointer', color: t.textSecondary }}><Eye size={13} /></button>
                      <button onClick={() => setShowDeleteConfirm(emp)} style={{ padding: '5px', borderRadius: '4px', border: 'none', background: 'none', cursor: 'pointer', color: t.danger }}><Trash2 size={13} /></button>
                      <button onClick={() => toggleFavorite(emp.id)} style={{ padding: '5px', borderRadius: '4px', border: 'none', background: 'none', cursor: 'pointer', color: favorites.includes(emp.id) ? t.danger : t.textSecondary }}>
                        <Heart size={13} fill={favorites.includes(emp.id) ? t.danger : 'none'} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ padding: '12px 16px', borderTop: `1px solid ${t.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '12px', color: t.textSecondary }}>Showing {paginatedEmployees.length} of {filteredEmployees.length} employees</span>
          <div style={{ display: 'flex', gap: '4px' }}>
            <button onClick={() => setCurrentPage(p => Math.max(1, p-1))} disabled={currentPage===1} style={{ padding: '6px 12px', borderRadius: '6px', border: `1px solid ${t.border}`, background: 'none', cursor: currentPage===1?'default':'pointer', opacity: currentPage===1?0.5:1, color: t.text }}>Prev</button>
            <span style={{ padding: '6px 12px', fontSize: '12px', color: t.textSecondary }}>Page {currentPage} of {totalPages}</span>
            <button onClick={() => setCurrentPage(p => Math.min(totalPages, p+1))} disabled={currentPage===totalPages} style={{ padding: '6px 12px', borderRadius: '6px', border: `1px solid ${t.border}`, background: 'none', cursor: currentPage===totalPages?'default':'pointer', opacity: currentPage===totalPages?0.5:1, color: t.text }}>Next</button>
          </div>
        </div>
      </div>
    </>
  );

  const renderAttendance = () => (
    <div style={{ background: t.surface, borderRadius: '16px', padding: '24px', border: `1px solid ${t.border}`, boxShadow: t.shadow }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
        <h3 style={{ fontSize: '18px', fontWeight: '600' }}>⏰ Attendance Tracker</h3>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button onClick={() => setShowMarkAttendance(true)} style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', background: t.primary, color: 'white', cursor: 'pointer', fontSize: '12px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Plus size={14} /> Mark Attendance
          </button>
        </div>
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '600px' }}>
          <thead>
            <tr style={{ borderBottom: `2px solid ${t.border}` }}>
              <th style={{ padding: '10px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: t.textSecondary }}>Employee</th>
              <th style={{ padding: '10px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: t.textSecondary }}>Date</th>
              <th style={{ padding: '10px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: t.textSecondary }}>Check In</th>
              <th style={{ padding: '10px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: t.textSecondary }}>Check Out</th>
              <th style={{ padding: '10px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: t.textSecondary }}>Status</th>
              <th style={{ padding: '10px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: t.textSecondary }}>Note</th>
            </tr>
          </thead>
          <tbody>
            {attendanceRecords.slice(0, 15).map(record => (
              <tr key={record.id} style={{ borderBottom: `1px solid ${t.border}` }}>
                <td style={{ padding: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <img src={record.employeeAvatar} alt="" style={{ width: '28px', height: '28px', borderRadius: '50%' }} />
                    <span style={{ fontSize: '13px', fontWeight: '500' }}>{record.employeeName}</span>
                  </div>
                </td>
                <td style={{ padding: '10px', fontSize: '12px' }}>{record.date}</td>
                <td style={{ padding: '10px', fontSize: '12px' }}>{record.checkIn}</td>
                <td style={{ padding: '10px', fontSize: '12px' }}>{record.checkOut}</td>
                <td style={{ padding: '10px' }}>
                  <span style={{ padding: '2px 8px', borderRadius: '8px', fontSize: '10px', fontWeight: '600', 
                    background: record.status==='Present'?'#d1fae5':record.status==='Late'?'#fef3c7':'#fee2e2', 
                    color: record.status==='Present'?'#059669':record.status==='Late'?'#d97706':'#dc2626' }}>
                    {record.status}
                  </span>
                </td>
                <td style={{ padding: '10px', fontSize: '11px', color: t.textSecondary }}>{record.note || '--'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderLeaves = () => (
    <div style={{ background: t.surface, borderRadius: '16px', padding: '24px', border: `1px solid ${t.border}`, boxShadow: t.shadow }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
        <h3 style={{ fontSize: '18px', fontWeight: '600' }}>🏖️ Leave Management</h3>
        <div style={{ display: 'flex', gap: '8px' }}>
          {['all', 'pending', 'approved', 'rejected'].map(f => (
            <button key={f} onClick={() => setLeaveFilter(f)} style={{ 
              padding: '6px 14px', borderRadius: '8px', border: `1px solid ${leaveFilter===f ? t.primary : t.border}`, 
              background: leaveFilter===f ? t.primary : 'none', color: leaveFilter===f ? 'white' : t.text, 
              cursor: 'pointer', fontSize: '12px', fontWeight: '500', textTransform: 'capitalize' 
            }}>{f}</button>
          ))}
          <button onClick={() => setShowLeaveForm(true)} style={{ padding: '8px 14px', borderRadius: '8px', border: 'none', background: t.success, color: 'white', cursor: 'pointer', fontSize: '12px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Plus size={14} /> New Request
          </button>
        </div>
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '700px' }}>
          <thead>
            <tr style={{ borderBottom: `2px solid ${t.border}` }}>
              <th style={{ padding: '12px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: t.textSecondary }}>Employee</th>
              <th style={{ padding: '12px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: t.textSecondary }}>Type</th>
              <th style={{ padding: '12px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: t.textSecondary }}>Duration</th>
              <th style={{ padding: '12px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: t.textSecondary }}>Days</th>
              <th style={{ padding: '12px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: t.textSecondary }}>Reason</th>
              <th style={{ padding: '12px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: t.textSecondary }}>Status</th>
              <th style={{ padding: '12px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: t.textSecondary }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {leaveRequests.filter(l => leaveFilter === 'all' ? true : l.status.toLowerCase() === leaveFilter).map(req => (
              <tr key={req.id} style={{ borderBottom: `1px solid ${t.border}` }}>
                <td style={{ padding: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <img src={req.employeeAvatar} alt="" style={{ width: '32px', height: '32px', borderRadius: '50%' }} />
                    <span style={{ fontSize: '13px', fontWeight: '500' }}>{req.employeeName}</span>
                  </div>
                </td>
                <td style={{ padding: '12px', fontSize: '12px' }}>{req.leaveType}</td>
                <td style={{ padding: '12px', fontSize: '12px', color: t.textSecondary }}>{req.fromDate} → {req.toDate}</td>
                <td style={{ padding: '12px', fontSize: '12px', fontWeight: '500' }}>{req.days} days</td>
                <td style={{ padding: '12px', fontSize: '11px', color: t.textSecondary, maxWidth: '150px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{req.reason}</td>
                <td style={{ padding: '12px' }}>
                  <span style={{ padding: '2px 10px', borderRadius: '10px', fontSize: '10px', fontWeight: '600', 
                    background: req.status==='Approved'?'#d1fae5':req.status==='Pending'?'#fef3c7':'#fee2e2', 
                    color: req.status==='Approved'?'#059669':req.status==='Pending'?'#d97706':'#dc2626' }}>
                    {req.status}
                  </span>
                </td>
                <td style={{ padding: '12px' }}>
                  {req.status === 'Pending' && (
                    <div style={{ display: 'flex', gap: '4px' }}>
                      <button onClick={() => handleApproveLeave(req.id)} style={{ padding: '4px 10px', borderRadius: '6px', border: 'none', background: t.success, color: 'white', cursor: 'pointer', fontSize: '11px', fontWeight: '600' }}>Approve</button>
                      <button onClick={() => handleRejectLeave(req.id)} style={{ padding: '4px 10px', borderRadius: '6px', border: 'none', background: t.danger, color: 'white', cursor: 'pointer', fontSize: '11px', fontWeight: '600' }}>Reject</button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderPerformance = () => (
    <div style={{ background: t.surface, borderRadius: '16px', padding: '24px', border: `1px solid ${t.border}`, boxShadow: t.shadow }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h3 style={{ fontSize: '18px', fontWeight: '600' }}>📈 Performance Reviews</h3>
        <button onClick={() => setShowReviewForm(true)} style={{ padding: '8px 14px', borderRadius: '8px', border: 'none', background: t.primary, color: 'white', cursor: 'pointer', fontSize: '12px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '4px' }}>
          <Plus size={14} /> New Review
        </button>
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '700px' }}>
          <thead>
            <tr style={{ borderBottom: `2px solid ${t.border}` }}>
              <th style={{ padding: '12px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: t.textSecondary }}>Employee</th>
              <th style={{ padding: '12px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: t.textSecondary }}>Type</th>
              <th style={{ padding: '12px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: t.textSecondary }}>Date</th>
              <th style={{ padding: '12px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: t.textSecondary }}>Score</th>
              <th style={{ padding: '12px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: t.textSecondary }}>Reviewer</th>
              <th style={{ padding: '12px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: t.textSecondary }}>Comments</th>
              <th style={{ padding: '12px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: t.textSecondary }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {performanceReviews.map(review => (
              <tr key={review.id} style={{ borderBottom: `1px solid ${t.border}` }}>
                <td style={{ padding: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <img src={review.employeeAvatar} alt="" style={{ width: '32px', height: '32px', borderRadius: '50%' }} />
                    <span style={{ fontSize: '13px', fontWeight: '500' }}>{review.employeeName}</span>
                  </div>
                </td>
                <td style={{ padding: '12px', fontSize: '12px' }}>{review.reviewType}</td>
                <td style={{ padding: '12px', fontSize: '12px' }}>{review.date}</td>
                <td style={{ padding: '12px' }}>
                  {review.score ? <span style={{ fontSize: '14px', fontWeight: '600', color: '#f59e0b' }}>⭐ {review.score}</span> : <span style={{ color: t.textSecondary }}>--</span>}
                </td>
                <td style={{ padding: '12px', fontSize: '12px' }}>{review.reviewer}</td>
                <td style={{ padding: '12px', fontSize: '11px', color: t.textSecondary, maxWidth: '150px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{review.comments}</td>
                <td style={{ padding: '12px' }}>
                  <span style={{ padding: '2px 10px', borderRadius: '10px', fontSize: '10px', fontWeight: '600', 
                    background: review.status==='Completed'?'#d1fae5':'#fef3c7', 
                    color: review.status==='Completed'?'#059669':'#d97706' }}>
                    {review.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderReports = () => (
    <div style={{ display: 'grid', gap: '16px' }}>
      <div style={{ background: t.surface, borderRadius: '16px', padding: '24px', border: `1px solid ${t.border}`, boxShadow: t.shadow }}>
        <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>📋 Reports & Analytics</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '12px' }}>
          {[
            { icon: Users, label: 'Employee Directory', desc: 'Complete employee list with details', action: () => handleExport('employees') },
            { icon: Clock, label: 'Attendance Report', desc: 'Daily attendance summary', action: () => setActiveTab('attendance') },
            { icon: Calendar, label: 'Leave Summary', desc: 'All leave requests and status', action: () => setActiveTab('leaves') },
            { icon: TrendingUp, label: 'Performance Analytics', desc: 'Review scores and trends', action: () => setActiveTab('performance') },
            { icon: DollarSign, label: 'Salary Report', desc: 'Department-wise compensation', action: () => addNotification('Report', 'Salary report generated!', 'success') },
            { icon: PieChart, label: 'Department Overview', desc: 'Distribution and headcount stats', action: () => addNotification('Report', 'Department report generated!', 'success') },
          ].map((report, i) => (
            <div key={i} onClick={report.action} style={{ padding: '20px', borderRadius: '12px', border: `1px solid ${t.border}`, background: t.surfaceHover, cursor: 'pointer', transition: 'all 0.2s' }}>
              <report.icon size={24} color={t.primary} style={{ marginBottom: '12px' }} />
              <h4 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '4px' }}>{report.label}</h4>
              <p style={{ fontSize: '12px', color: t.textSecondary }}>{report.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // ========== MAIN RENDER ==========
  return (
    <div style={{ background: t.bg, minHeight: '100vh', fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", color: t.text }}>
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        @keyframes slideIn { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
        select { appearance: none; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 10px center; padding-right: 32px; }
      `}</style>

      <NotificationToast />

      {/* SIDEBAR */}
      <div style={{ position: 'fixed', left: 0, top: 0, bottom: 0, width: sidebarCollapsed ? '64px' : '240px', background: t.sidebar, color: 'white', transition: 'width 0.3s', zIndex: 1000, display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Users size={20} color="white" />
          </div>
          {!sidebarCollapsed && <div><div style={{ fontWeight: '700', fontSize: '16px' }}>HRMS Pro</div><div style={{ fontSize: '10px', opacity: 0.7 }}>People Management</div></div>}
        </div>
        <nav style={{ flex: 1, padding: '12px' }}>
          {[
            { tab: 'dashboard', icon: BarChart3, label: 'Dashboard' },
            { tab: 'employees', icon: Users, label: 'Employees', badge: employees.length },
            { tab: 'attendance', icon: Clock, label: 'Attendance' },
            { tab: 'leaves', icon: Calendar, label: 'Leaves', badge: leaveRequests.filter(l => l.status === 'Pending').length },
            { tab: 'performance', icon: TrendingUp, label: 'Performance', badge: performanceReviews.filter(r => r.status === 'Scheduled').length },
            { tab: 'reports', icon: FileText, label: 'Reports' },
          ].map(item => (
            <button key={item.tab} onClick={() => { setActiveTab(item.tab); setCurrentPage(1); }}
              style={{ width: '100%', padding: sidebarCollapsed ? '12px' : '12px 16px', marginBottom: '4px', borderRadius: '10px', border: 'none', cursor: 'pointer', 
                background: activeTab === item.tab ? 'rgba(59,130,246,0.2)' : 'transparent', 
                color: activeTab === item.tab ? '#3b82f6' : 'rgba(255,255,255,0.7)', 
                display: 'flex', alignItems: 'center', gap: '12px', fontWeight: activeTab === item.tab ? '600' : '400', 
                justifyContent: sidebarCollapsed ? 'center' : 'flex-start' }}>
              <item.icon size={20} />
              {!sidebarCollapsed && <><span style={{ flex: 1, textAlign: 'left', fontSize: '14px' }}>{item.label}</span>
                {item.badge > 0 && <span style={{ background: '#ef4444', color: 'white', padding: '2px 8px', borderRadius: '12px', fontSize: '11px', fontWeight: '600' }}>{item.badge}</span>}</>}
            </button>
          ))}
        </nav>
        <div style={{ padding: '12px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <button onClick={() => setSidebarCollapsed(!sidebarCollapsed)} style={{ width: '100%', padding: '8px', borderRadius: '8px', border: 'none', background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.5)', cursor: 'pointer', display: 'flex', justifyContent: 'center' }}>
            {sidebarCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div style={{ marginLeft: sidebarCollapsed ? '64px' : '240px', transition: 'margin-left 0.3s', minHeight: '100vh' }}>
        {/* HEADER */}
        <header style={{ background: t.surface, borderBottom: `1px solid ${t.border}`, padding: '10px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 100 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button onClick={() => setSidebarCollapsed(!sidebarCollapsed)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: t.textSecondary }}><Menu size={20} /></button>
            <h2 style={{ fontSize: '16px', fontWeight: '600' }}>
              {activeTab === 'dashboard' && 'Dashboard'} {activeTab === 'employees' && 'Employees'} {activeTab === 'attendance' && 'Attendance'} {activeTab === 'leaves' && 'Leave Management'} {activeTab === 'performance' && 'Performance'} {activeTab === 'reports' && 'Reports'}
            </h2>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ position: 'relative' }}>
              <Search size={14} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: t.textSecondary }} />
              <input type="text" placeholder="Search..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
                style={{ padding: '7px 10px 7px 32px', borderRadius: '8px', border: `1px solid ${t.border}`, background: t.bg, color: t.text, fontSize: '12px', width: '200px' }} />
            </div>
            <button onClick={() => setDarkMode(!darkMode)} style={{ padding: '7px', borderRadius: '8px', border: `1px solid ${t.border}`, background: 'none', cursor: 'pointer', color: t.textSecondary }}>{darkMode ? <Sun size={16} /> : <Moon size={16} />}</button>
            <div ref={notificationRef} style={{ position: 'relative' }}>
              <button onClick={() => setShowNotifications(!showNotifications)} style={{ padding: '7px', borderRadius: '8px', border: `1px solid ${t.border}`, background: 'none', cursor: 'pointer', color: t.textSecondary, position: 'relative' }}>
                <Bell size={16} />
                {notifications.length > 0 && <span style={{ position: 'absolute', top: '-4px', right: '-4px', background: '#ef4444', color: 'white', fontSize: '9px', width: '16px', height: '16px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '600' }}>{notifications.length}</span>}
              </button>
            </div>
            <div ref={profileMenuRef} style={{ position: 'relative' }}>
              <button onClick={() => setShowProfileMenu(!showProfileMenu)} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '4px 10px', borderRadius: '8px', border: `1px solid ${t.border}`, background: 'none', cursor: 'pointer', color: t.text }}>
                <img src="https://i.pravatar.cc/32?u=admin" alt="" style={{ width: '26px', height: '26px', borderRadius: '50%' }} />
                <span style={{ fontSize: '12px' }}>HR Admin</span>
                <ChevronDown size={12} />
              </button>
              {showProfileMenu && (
                <div style={{ position: 'absolute', top: '100%', right: 0, width: '180px', background: t.surface, borderRadius: '10px', border: `1px solid ${t.border}`, boxShadow: t.shadowLg, marginTop: '6px', zIndex: 200 }}>
                  {[
                    { label: 'Profile', icon: User, action: 'profile' },
                    { label: 'Settings', icon: Settings, action: 'settings' },
                    { label: 'Help', icon: HelpCircle, action: 'help' },
                    { label: 'Logout', icon: LogOut, action: 'logout' },
                  ].map(item => (
                    <button key={item.label} onClick={() => handleProfileAction(item.action)}
                      style={{ display: 'flex', alignItems: 'center', gap: '8px', width: '100%', padding: '10px 14px', border: 'none', borderBottom: `1px solid ${t.border}`, background: 'none', color: t.text, cursor: 'pointer', fontSize: '12px' }}>
                      <item.icon size={14} /> {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </header>

        {/* CONTENT AREA */}
        <div style={{ padding: '20px 24px' }}>
          {loading ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
              {[1,2,3,4,5,6].map(i => (
                <div key={i} style={{ background: t.surface, borderRadius: '16px', padding: '24px', border: `1px solid ${t.border}`, animation: 'pulse 1.5s infinite' }}>
                  <div style={{ height: '16px', width: '60%', background: t.border, borderRadius: '4px', marginBottom: '12px' }} />
                  <div style={{ height: '32px', width: '80%', background: t.border, borderRadius: '4px' }} />
                </div>
              ))}
            </div>
          ) : (
            <>
              {activeTab === 'dashboard' && renderDashboard()}
              {activeTab === 'employees' && renderEmployees()}
              {activeTab === 'attendance' && renderAttendance()}
              {activeTab === 'leaves' && renderLeaves()}
              {activeTab === 'performance' && renderPerformance()}
              {activeTab === 'reports' && renderReports()}
            </>
          )}
        </div>
      </div>

      {/* ========== ALL MODALS ========== */}
      
      {/* Add Employee Modal */}
      {showAddEmployee && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000, padding: '20px' }} onClick={() => setShowAddEmployee(false)}>
          <div style={{ background: t.surface, borderRadius: '16px', padding: '24px', maxWidth: '500px', width: '100%', maxHeight: '80vh', overflow: 'auto' }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '600' }}>Add New Employee</h3>
              <button onClick={() => setShowAddEmployee(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: t.textSecondary }}><X size={18} /></button>
            </div>
            <div style={{ display: 'grid', gap: '10px' }}>
              <input placeholder="Full Name *" value={newEmployee.name} onChange={e => setNewEmployee({...newEmployee, name: e.target.value})} style={{ padding: '8px 12px', borderRadius: '8px', border: `1px solid ${t.border}`, background: t.bg, color: t.text, fontSize: '13px' }} />
              <input placeholder="Email *" value={newEmployee.email} onChange={e => setNewEmployee({...newEmployee, email: e.target.value})} style={{ padding: '8px 12px', borderRadius: '8px', border: `1px solid ${t.border}`, background: t.bg, color: t.text, fontSize: '13px' }} />
              <input placeholder="Phone" value={newEmployee.phone} onChange={e => setNewEmployee({...newEmployee, phone: e.target.value})} style={{ padding: '8px 12px', borderRadius: '8px', border: `1px solid ${t.border}`, background: t.bg, color: t.text, fontSize: '13px' }} />
              <select value={newEmployee.department} onChange={e => setNewEmployee({...newEmployee, department: e.target.value})} style={{ padding: '8px 12px', borderRadius: '8px', border: `1px solid ${t.border}`, background: t.bg, color: t.text, fontSize: '13px' }}>
                <option value="">Select Department</option>
                {departments.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
              <select value={newEmployee.role} onChange={e => setNewEmployee({...newEmployee, role: e.target.value})} style={{ padding: '8px 12px', borderRadius: '8px', border: `1px solid ${t.border}`, background: t.bg, color: t.text, fontSize: '13px' }}>
                <option value="">Select Role</option>
                {roles.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
              <select value={newEmployee.location} onChange={e => setNewEmployee({...newEmployee, location: e.target.value})} style={{ padding: '8px 12px', borderRadius: '8px', border: `1px solid ${t.border}`, background: t.bg, color: t.text, fontSize: '13px' }}>
                <option value="">Select Location</option>
                {locations.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
              <input placeholder="Salary" type="number" value={newEmployee.salary} onChange={e => setNewEmployee({...newEmployee, salary: e.target.value})} style={{ padding: '8px 12px', borderRadius: '8px', border: `1px solid ${t.border}`, background: t.bg, color: t.text, fontSize: '13px' }} />
              <input type="date" value={newEmployee.joinDate} onChange={e => setNewEmployee({...newEmployee, joinDate: e.target.value})} style={{ padding: '8px 12px', borderRadius: '8px', border: `1px solid ${t.border}`, background: t.bg, color: t.text, fontSize: '13px' }} />
              <select value={newEmployee.status} onChange={e => setNewEmployee({...newEmployee, status: e.target.value})} style={{ padding: '8px 12px', borderRadius: '8px', border: `1px solid ${t.border}`, background: t.bg, color: t.text, fontSize: '13px' }}>
                <option value="Active">Active</option>
                <option value="Probation">Probation</option>
                <option value="Contract">Contract</option>
              </select>
              <button onClick={handleAddEmployee} style={{ padding: '10px', borderRadius: '8px', border: 'none', background: t.primary, color: 'white', cursor: 'pointer', fontWeight: '600', fontSize: '13px', marginTop: '8px' }}>➕ Add Employee</button>
            </div>
          </div>
        </div>
      )}

      {/* Mark Attendance Modal */}
      {showMarkAttendance && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000, padding: '20px' }} onClick={() => setShowMarkAttendance(false)}>
          <div style={{ background: t.surface, borderRadius: '16px', padding: '24px', maxWidth: '450px', width: '100%' }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '600' }}>⏰ Mark Attendance</h3>
              <button onClick={() => setShowMarkAttendance(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: t.textSecondary }}><X size={18} /></button>
            </div>
            <div style={{ display: 'grid', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '12px', marginBottom: '4px', display: 'block' }}>Employee *</label>
                <select value={selectedAttendanceEmployee} onChange={e => setSelectedAttendanceEmployee(e.target.value)} style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: `1px solid ${t.border}`, background: t.bg, color: t.text, fontSize: '13px' }}>
                  <option value="">Select Employee</option>
                  {employees.filter(e => e.status === 'Active').map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize: '12px', marginBottom: '4px', display: 'block' }}>Status *</label>
                <select value={attendanceStatus} onChange={e => setAttendanceStatus(e.target.value)} style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: `1px solid ${t.border}`, background: t.bg, color: t.text, fontSize: '13px' }}>
                  <option value="Present">✅ Present</option>
                  <option value="Late">⚠️ Late</option>
                  <option value="Absent">❌ Absent</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: '12px', marginBottom: '4px', display: 'block' }}>Note (Optional)</label>
                <input placeholder="e.g., Came late due to traffic" value={attendanceNote} onChange={e => setAttendanceNote(e.target.value)} style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: `1px solid ${t.border}`, background: t.bg, color: t.text, fontSize: '13px' }} />
              </div>
              <button onClick={handleMarkAttendance} style={{ padding: '10px', borderRadius: '8px', border: 'none', background: t.success, color: 'white', cursor: 'pointer', fontWeight: '600', fontSize: '13px', marginTop: '8px' }}>✅ Submit Attendance</button>
            </div>
          </div>
        </div>
      )}

      {/* Leave Request Form Modal */}
      {showLeaveForm && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000, padding: '20px' }} onClick={() => setShowLeaveForm(false)}>
          <div style={{ background: t.surface, borderRadius: '16px', padding: '24px', maxWidth: '450px', width: '100%' }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '600' }}>🏖️ New Leave Request</h3>
              <button onClick={() => setShowLeaveForm(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: t.textSecondary }}><X size={18} /></button>
            </div>
            <div style={{ display: 'grid', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '12px', marginBottom: '4px', display: 'block' }}>Employee *</label>
                <select value={newLeaveRequest.employeeId} onChange={e => setNewLeaveRequest({...newLeaveRequest, employeeId: e.target.value})} style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: `1px solid ${t.border}`, background: t.bg, color: t.text, fontSize: '13px' }}>
                  <option value="">Select Employee</option>
                  {employees.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize: '12px', marginBottom: '4px', display: 'block' }}>Leave Type *</label>
                <select value={newLeaveRequest.leaveType} onChange={e => setNewLeaveRequest({...newLeaveRequest, leaveType: e.target.value})} style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: `1px solid ${t.border}`, background: t.bg, color: t.text, fontSize: '13px' }}>
                  {leaveTypes.map(lt => <option key={lt} value={lt}>{lt}</option>)}
                </select>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div>
                  <label style={{ fontSize: '12px', marginBottom: '4px', display: 'block' }}>From Date *</label>
                  <input type="date" value={newLeaveRequest.fromDate} onChange={e => setNewLeaveRequest({...newLeaveRequest, fromDate: e.target.value})} style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: `1px solid ${t.border}`, background: t.bg, color: t.text, fontSize: '13px' }} />
                </div>
                <div>
                  <label style={{ fontSize: '12px', marginBottom: '4px', display: 'block' }}>To Date *</label>
                  <input type="date" value={newLeaveRequest.toDate} onChange={e => setNewLeaveRequest({...newLeaveRequest, toDate: e.target.value})} style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: `1px solid ${t.border}`, background: t.bg, color: t.text, fontSize: '13px' }} />
                </div>
              </div>
              <div>
                <label style={{ fontSize: '12px', marginBottom: '4px', display: 'block' }}>Reason</label>
                <textarea placeholder="Enter reason for leave..." value={newLeaveRequest.reason} onChange={e => setNewLeaveRequest({...newLeaveRequest, reason: e.target.value})} rows="3" style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: `1px solid ${t.border}`, background: t.bg, color: t.text, fontSize: '13px', resize: 'vertical' }} />
              </div>
              <button onClick={handleSubmitLeaveRequest} style={{ padding: '10px', borderRadius: '8px', border: 'none', background: t.warning, color: 'white', cursor: 'pointer', fontWeight: '600', fontSize: '13px', marginTop: '8px' }}>📤 Submit Leave Request</button>
            </div>
          </div>
        </div>
      )}

      {/* Performance Review Form Modal */}
      {showReviewForm && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000, padding: '20px' }} onClick={() => setShowReviewForm(false)}>
          <div style={{ background: t.surface, borderRadius: '16px', padding: '24px', maxWidth: '500px', width: '100%' }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '600' }}>📈 New Performance Review</h3>
              <button onClick={() => setShowReviewForm(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: t.textSecondary }}><X size={18} /></button>
            </div>
            <div style={{ display: 'grid', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '12px', marginBottom: '4px', display: 'block' }}>Employee *</label>
                <select value={newReview.employeeId} onChange={e => setNewReview({...newReview, employeeId: e.target.value})} style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: `1px solid ${t.border}`, background: t.bg, color: t.text, fontSize: '13px' }}>
                  <option value="">Select Employee</option>
                  {employees.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize: '12px', marginBottom: '4px', display: 'block' }}>Review Type *</label>
                <select value={newReview.reviewType} onChange={e => setNewReview({...newReview, reviewType: e.target.value})} style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: `1px solid ${t.border}`, background: t.bg, color: t.text, fontSize: '13px' }}>
                  {reviewTypes.map(rt => <option key={rt} value={rt}>{rt}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize: '12px', marginBottom: '4px', display: 'block' }}>Date *</label>
                <input type="date" value={newReview.date} onChange={e => setNewReview({...newReview, date: e.target.value})} style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: `1px solid ${t.border}`, background: t.bg, color: t.text, fontSize: '13px' }} />
              </div>
              <div>
                <label style={{ fontSize: '12px', marginBottom: '4px', display: 'block' }}>Reviewer</label>
                <input value={newReview.reviewer} onChange={e => setNewReview({...newReview, reviewer: e.target.value})} style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: `1px solid ${t.border}`, background: t.bg, color: t.text, fontSize: '13px' }} />
              </div>
              <div>
                <label style={{ fontSize: '12px', marginBottom: '4px', display: 'block' }}>Score (1-5)</label>
                <select value={newReview.score} onChange={e => setNewReview({...newReview, score: e.target.value})} style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: `1px solid ${t.border}`, background: t.bg, color: t.text, fontSize: '13px' }}>
                  <option value="">Select Score</option>
                  <option value="5">⭐⭐⭐⭐⭐ 5 - Outstanding</option>
                  <option value="4">⭐⭐⭐⭐ 4 - Excellent</option>
                  <option value="3">⭐⭐⭐ 3 - Good</option>
                  <option value="2">⭐⭐ 2 - Needs Improvement</option>
                  <option value="1">⭐ 1 - Poor</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: '12px', marginBottom: '4px', display: 'block' }}>Comments</label>
                <textarea placeholder="Review comments..." value={newReview.comments} onChange={e => setNewReview({...newReview, comments: e.target.value})} rows="3" style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: `1px solid ${t.border}`, background: t.bg, color: t.text, fontSize: '13px', resize: 'vertical' }} />
              </div>
              <button onClick={handleSubmitReview} style={{ padding: '10px', borderRadius: '8px', border: 'none', background: t.purple, color: 'white', cursor: 'pointer', fontWeight: '600', fontSize: '13px', marginTop: '8px' }}>📊 Submit Review</button>
            </div>
          </div>
        </div>
      )}

      {/* Employee Detail Modal */}
      {showEmployeeDetail && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000, padding: '20px' }} onClick={() => setShowEmployeeDetail(null)}>
          <div style={{ background: t.surface, borderRadius: '16px', maxWidth: '550px', width: '100%', maxHeight: '80vh', overflow: 'auto' }} onClick={e => e.stopPropagation()}>
            <div style={{ padding: '20px', background: t.gradient, color: 'white', borderRadius: '16px 16px 0 0', display: 'flex', gap: '14px', alignItems: 'center' }}>
              <img src={showEmployeeDetail.avatar} alt="" style={{ width: '64px', height: '64px', borderRadius: '50%', border: '3px solid white' }} />
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: '18px', marginBottom: '2px' }}>{showEmployeeDetail.name}</h3>
                <p style={{ fontSize: '12px', opacity: 0.9, marginBottom: '4px' }}>{showEmployeeDetail.role}</p>
                <span style={{ background: 'rgba(255,255,255,0.2)', padding: '2px 10px', borderRadius: '8px', fontSize: '10px' }}>{showEmployeeDetail.department}</span>
              </div>
              <button onClick={() => setShowEmployeeDetail(null)} style={{ background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '50%', width: '28px', height: '28px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}><X size={14} /></button>
            </div>
            <div style={{ padding: '16px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', fontSize: '12px' }}>
                <div><span style={{ color: t.textSecondary }}>Email:</span> <strong>{showEmployeeDetail.email}</strong></div>
                <div><span style={{ color: t.textSecondary }}>Phone:</span> <strong>{showEmployeeDetail.phone}</strong></div>
                <div><span style={{ color: t.textSecondary }}>Location:</span> <strong>{showEmployeeDetail.location}</strong></div>
                <div><span style={{ color: t.textSecondary }}>Salary:</span> <strong style={{ color: '#10b981' }}>${showEmployeeDetail.salary?.toLocaleString()}</strong></div>
                <div><span style={{ color: t.textSecondary }}>Join Date:</span> <strong>{showEmployeeDetail.joinDate}</strong></div>
                <div><span style={{ color: t.textSecondary }}>Performance:</span> <strong style={{ color: '#f59e0b' }}>⭐ {showEmployeeDetail.performance}</strong></div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000, padding: '20px' }} onClick={() => setShowDeleteConfirm(null)}>
          <div style={{ background: t.surface, borderRadius: '16px', padding: '28px', maxWidth: '380px', width: '100%', textAlign: 'center' }} onClick={e => e.stopPropagation()}>
            <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: '#fee2e2', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
              <Trash2 size={24} color="#ef4444" />
            </div>
            <h3 style={{ fontSize: '16px', marginBottom: '6px' }}>Delete Employee?</h3>
            <p style={{ fontSize: '13px', color: t.textSecondary, marginBottom: '20px' }}>Are you sure you want to delete <strong>{showDeleteConfirm.name}</strong>?</p>
            <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
              <button onClick={() => setShowDeleteConfirm(null)} style={{ padding: '8px 20px', borderRadius: '8px', border: `1px solid ${t.border}`, background: 'none', cursor: 'pointer', color: t.text, fontSize: '13px' }}>Cancel</button>
              <button onClick={() => handleDeleteEmployee(showDeleteConfirm.id)} style={{ padding: '8px 20px', borderRadius: '8px', border: 'none', background: '#ef4444', color: 'white', cursor: 'pointer', fontSize: '13px' }}>Delete</button>
            </div>
          </div>
        </div>
      )}

      {/* Profile Settings Modal */}
      {showProfileSettings && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000, padding: '20px' }} onClick={() => setShowProfileSettings(false)}>
          <div style={{ background: t.surface, borderRadius: '16px', padding: '24px', maxWidth: '400px', width: '100%' }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '600' }}>Profile Settings</h3>
              <button onClick={() => setShowProfileSettings(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: t.textSecondary }}><X size={18} /></button>
            </div>
            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
              <img src="https://i.pravatar.cc/100?u=admin" alt="" style={{ width: '80px', height: '80px', borderRadius: '50%', marginBottom: '12px' }} />
              <h4 style={{ fontSize: '16px' }}>HR Administrator</h4>
              <p style={{ fontSize: '13px', color: t.textSecondary }}>admin@hrmspro.com</p>
            </div>
            <div style={{ display: 'grid', gap: '10px' }}>
              <div style={{ padding: '10px', borderRadius: '8px', background: t.surfaceHover, fontSize: '13px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>Dark Mode</span>
                <button onClick={() => setDarkMode(!darkMode)} style={{ padding: '4px 12px', borderRadius: '6px', border: `1px solid ${t.border}`, background: darkMode ? t.primary : 'none', color: darkMode ? 'white' : t.text, cursor: 'pointer', fontSize: '11px' }}>{darkMode ? 'ON' : 'OFF'}</button>
              </div>
              <button onClick={() => { setShowProfileSettings(false); setShowAddEmployee(true); }} style={{ padding: '10px', borderRadius: '8px', border: `1px solid ${t.border}`, background: 'none', cursor: 'pointer', color: t.text, fontSize: '13px', textAlign: 'left' }}>➕ Add New Employee</button>
              <button onClick={() => { setShowProfileSettings(false); handleExport('employees'); }} style={{ padding: '10px', borderRadius: '8px', border: `1px solid ${t.border}`, background: 'none', cursor: 'pointer', color: t.text, fontSize: '13px', textAlign: 'left' }}>📥 Export All Data</button>
              <button onClick={() => { setShowProfileSettings(false); addNotification('Help', 'Contact support@hrmspro.com', 'info'); }} style={{ padding: '10px', borderRadius: '8px', border: `1px solid ${t.border}`, background: 'none', cursor: 'pointer', color: t.text, fontSize: '13px', textAlign: 'left' }}>❓ Help & Support</button>
              <button onClick={() => { setShowProfileSettings(false); addNotification('Logged Out', 'You have been logged out', 'info'); }} style={{ padding: '10px', borderRadius: '8px', border: 'none', background: t.danger, color: 'white', cursor: 'pointer', fontSize: '13px', fontWeight: '500' }}>🚪 Logout</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;