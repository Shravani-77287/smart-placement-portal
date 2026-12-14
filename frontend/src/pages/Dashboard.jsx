import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Briefcase,
  FileText,
  BrainCircuit,
  MessageSquare,
  Shield,
  Info,
  LogOut,
  Search,
  Plus,
  Trash2,
  List,
  Columns,
  CheckCircle2,
  UploadCloud,
  ExternalLink,
  X,
  TrendingUp,
  Award,
  Clock
} from 'lucide-react';
import authService from '../services/authService';
import companyService from '../services/companyService';
import userService from '../services/userService';
import Analytics from '../components/Analytics';
import './Dashboard.css';

const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'https://smart-placement-portal-gren.onrender.com';

const STATUSES = ['Applied', 'Interviewing', 'Offered', 'Rejected'];

function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(() => {
    const loggedInUser = localStorage.getItem('user');
    return loggedInUser ? JSON.parse(loggedInUser) : null;
  });

  const [companies, setCompanies] = useState([]);
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'applications' | 'resume'
  const [viewMode, setViewMode] = useState('table'); // 'table' | 'kanban'
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState({ companyName: '', role: '' });
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [toast, setToast] = useState('');

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(''), 3000);
  };

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const data = await companyService.getCompanies();
        setCompanies(data);
      } catch (error) {
        console.error('Error fetching companies:', error);
      }
    };

    if (!user) {
      navigate('/login');
    } else {
      fetchCompanies();
    }
  }, [user, navigate]);

  // Live KPI Metrics
  const totalApps = companies.length;
  const interviewingCount = companies.filter((c) => c.status === 'Interviewing').length;
  const offeredCount = companies.filter((c) => c.status === 'Offered').length;
  const successRate =
    totalApps > 0 ? Math.round(((interviewingCount + offeredCount) / totalApps) * 100) : 0;

  // Filtered Applications
  const filteredCompanies = companies.filter((company) => {
    const matchesSearch =
      company.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      company.role.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = statusFilter === 'All' || company.status === statusFilter;
    return matchesSearch && matchesFilter;
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddCompany = async (e) => {
    e.preventDefault();
    try {
      const newCompany = await companyService.addCompany(formData);
      setCompanies([newCompany, ...companies]);
      setFormData({ companyName: '', role: '' });
      setIsModalOpen(false);
      showToast(`Added ${newCompany.companyName} to your tracker`);
    } catch (error) {
      console.error('Error adding company:', error);
      showToast('Failed to add application');
    }
  };

  const handleStatusChange = async (companyId, newStatus) => {
    try {
      const updatedCompany = await companyService.updateStatus(companyId, newStatus);
      setCompanies(companies.map((c) => (c._id === companyId ? updatedCompany : c)));
      showToast(`Status updated to ${newStatus}`);
    } catch (error) {
      console.error('Error updating status:', error);
      showToast('Failed to update status');
    }
  };

  const handleDelete = async (companyId) => {
    if (window.confirm('Are you sure you want to delete this application?')) {
      try {
        await companyService.deleteCompany(companyId);
        setCompanies(companies.filter((c) => c._id !== companyId));
        showToast('Application removed');
      } catch (error) {
        console.error('Error deleting company:', error);
      }
    }
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleResumeUpload = async (e) => {
    e.preventDefault();
    if (!file) {
      showToast('Please select a PDF file first');
      return;
    }
    const uploadData = new FormData();
    uploadData.append('resume', file);
    try {
      setUploading(true);
      const response = await userService.uploadResume(uploadData);
      const updatedUser = { ...user, resume: response.resume };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);
      setFile(null);
      showToast('Resume uploaded successfully');
    } catch (error) {
      showToast(error.response?.data?.message || 'Error uploading resume');
    } finally {
      setUploading(false);
    }
  };

  const getResumeUrl = () => {
    if (!user?.resume) return '#';
    return user.resume.startsWith('http') ? user.resume : `${API_BASE_URL}${user.resume}`;
  };

  const onLogout = () => {
    authService.logout();
    navigate('/login');
  };

  const initials = user?.name
    ? user.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : 'ST';

  // Reusable Applications Section (used in both Overview and Applications tab)
  const renderApplicationsSection = () => (
    <div className="card">
      <div className="card-header">
        <h3>Application Pipeline ({filteredCompanies.length})</h3>
        <div className="toolbar">
          <select
            className="filter-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <div className="view-toggle">
            <button
              className={viewMode === 'table' ? 'active' : ''}
              onClick={() => setViewMode('table')}
            >
              <List size={15} /> Table
            </button>
            <button
              className={viewMode === 'kanban' ? 'active' : ''}
              onClick={() => setViewMode('kanban')}
            >
              <Columns size={15} /> Board
            </button>
          </div>
        </div>
      </div>

      {filteredCompanies.length === 0 ? (
        <div className="empty-state">
          No applications match your current filter. Click <strong>Log Application</strong> to add one.
        </div>
      ) : viewMode === 'table' ? (
        <table className="app-table">
          <thead>
            <tr>
              <th>Company</th>
              <th>Role</th>
              <th>Stage</th>
              <th style={{ textAlign: 'right' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredCompanies.map((company) => (
              <tr key={company._id}>
                <td className="company-cell">
                  <strong>{company.companyName}</strong>
                </td>
                <td>{company.role}</td>
                <td>
                  <select
                    className={`status-select status-${company.status}`}
                    value={company.status}
                    onChange={(e) => handleStatusChange(company._id, e.target.value)}
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s} style={{ background: '#fff', color: '#0f172a' }}>
                        {s}
                      </option>
                    ))}
                  </select>
                </td>
                <td style={{ textAlign: 'right' }}>
                  <button
                    className="icon-delete-btn"
                    onClick={() => handleDelete(company._id)}
                    title="Delete Application"
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="kanban-grid">
          {STATUSES.map((status) => {
            const colItems = filteredCompanies.filter((c) => c.status === status);
            return (
              <div key={status} className="kanban-col">
                <div className="kanban-col-header">
                  <span>{status}</span>
                  <span className="kanban-count">{colItems.length}</span>
                </div>
                {colItems.map((company) => (
                  <div key={company._id} className="kanban-card">
                    <strong>{company.companyName}</strong>
                    <span>{company.role}</span>
                    <div className="kanban-card-actions">
                      <select
                        className={`status-select status-${company.status}`}
                        value={company.status}
                        onChange={(e) => handleStatusChange(company._id, e.target.value)}
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s} style={{ background: '#fff', color: '#0f172a' }}>
                            {s}
                          </option>
                        ))}
                      </select>
                      <button
                        className="icon-delete-btn"
                        onClick={() => handleDelete(company._id)}
                        title="Delete"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );

  return (
    <div className="portal-shell">
      {/* Left Sidebar */}
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <Briefcase size={20} />
          </div>
          <div>
            <h2>Placement Portal</h2>
            <span>Career Workspace</span>
          </div>
        </div>

        <div className="nav-section-label">Workspace</div>
        <button
          className={`nav-btn ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          <LayoutDashboard size={18} /> Overview
        </button>
        <button
          className={`nav-btn ${activeTab === 'applications' ? 'active' : ''}`}
          onClick={() => setActiveTab('applications')}
        >
          <Briefcase size={18} /> My Applications
        </button>
        <button
          className={`nav-btn ${activeTab === 'resume' ? 'active' : ''}`}
          onClick={() => setActiveTab('resume')}
        >
          <FileText size={18} /> Resume Vault
        </button>

        <div className="nav-section-label">Preparation</div>
        <button className="nav-btn" onClick={() => navigate('/quiz')}>
          <BrainCircuit size={18} /> Practice Quizzes
        </button>
        <button className="nav-btn" onClick={() => navigate('/interview')}>
          <MessageSquare size={18} /> Mock Interview Prep
        </button>

        {user?.role === 'admin' && (
          <>
            <div className="nav-section-label">Administration</div>
            <button className="nav-btn admin-btn" onClick={() => navigate('/admin')}>
              <Shield size={18} /> Admin Portal
            </button>
          </>
        )}

        <div className="sidebar-footer">
          <button className="nav-btn" onClick={() => navigate('/about')}>
            <Info size={18} /> About App
          </button>
          <button className="nav-btn logout-btn" onClick={onLogout}>
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="main-area">
        {/* Top Bar */}
        <header className="topbar">
          <div className="topbar-search">
            <Search size={16} color="#64748b" />
            <input
              type="text"
              placeholder="Search companies or roles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="topbar-right">
            <button className="primary-btn" onClick={() => setIsModalOpen(true)}>
              <Plus size={16} /> Log Application
            </button>

            <div className="user-chip">
              <div className="user-avatar">{initials}</div>
              <div className="user-meta">
                <strong>{user?.name || 'Student'}</strong>
                <span>{user?.role || 'student'}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Body */}
        <main className="content-body">
          {activeTab === 'overview' && (
            <>
              <div className="page-header">
                <h1>Welcome back, {user?.name?.split(' ')[0] || 'Student'}</h1>
                <p>Track your active applications, monitor progress, and stay placement-ready.</p>
              </div>

              {/* KPI Cards */}
              <div className="kpi-grid">
                <div className="kpi-card">
                  <div>
                    <div className="kpi-label">Total Applications</div>
                    <div className="kpi-value">{totalApps}</div>
                    <div className="kpi-sub">Tracked across all stages</div>
                  </div>
                  <div className="kpi-icon indigo">
                    <Briefcase size={20} />
                  </div>
                </div>

                <div className="kpi-card">
                  <div>
                    <div className="kpi-label">Active Interviews</div>
                    <div className="kpi-value">{interviewingCount}</div>
                    <div className="kpi-sub">In progress right now</div>
                  </div>
                  <div className="kpi-icon amber">
                    <Clock size={20} />
                  </div>
                </div>

                <div className="kpi-card">
                  <div>
                    <div className="kpi-label">Offers Received</div>
                    <div className="kpi-value">{offeredCount}</div>
                    <div className="kpi-sub">Confirmed placement offers</div>
                  </div>
                  <div className="kpi-icon mint">
                    <Award size={20} />
                  </div>
                </div>

                <div className="kpi-card">
                  <div>
                    <div className="kpi-label">Shortlist Rate</div>
                    <div className="kpi-value">{successRate}%</div>
                    <div className="kpi-sub">Interview + Offer ratio</div>
                  </div>
                  <div className="kpi-icon blue">
                    <TrendingUp size={20} />
                  </div>
                </div>
              </div>

              {/* Analytics Card */}
              <div className="card">
                <div className="card-header">
                  <h3>Application Analytics</h3>
                </div>
                <Analytics companies={companies} />
              </div>

              {/* Applications Table/Board */}
              {renderApplicationsSection()}
            </>
          )}

          {activeTab === 'applications' && (
            <>
              <div className="page-header">
                <h1>My Applications</h1>
                <p>Switch between Table and Kanban Board views to update your interview stages.</p>
              </div>
              {renderApplicationsSection()}
            </>
          )}

          {activeTab === 'resume' && (
            <>
              <div className="page-header">
                <h1>Resume Vault</h1>
                <p>Keep your latest ATS-friendly PDF resume ready for upcoming campus drives.</p>
              </div>

              <div className="resume-grid">
                <div className="card">
                  <div className="card-header">
                    <h3>Upload Resume (PDF)</h3>
                  </div>

                  {user?.resume ? (
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '14px 16px',
                        background: 'var(--pastel-mint-bg)',
                        color: 'var(--pastel-mint-text)',
                        borderRadius: '10px',
                        marginBottom: '18px'
                      }}
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}>
                        <CheckCircle2 size={18} /> Active resume on file
                      </span>
                      <a
                        href={getResumeUrl()}
                        target="_blank"
                        rel="noreferrer"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          color: 'var(--pastel-mint-text)',
                          fontWeight: 600,
                          textDecoration: 'none'
                        }}
                      >
                        View PDF <ExternalLink size={15} />
                      </a>
                    </div>
                  ) : (
                    <p style={{ color: 'var(--text-muted)', marginTop: 0 }}>
                      No resume uploaded yet. Upload a PDF below.
                    </p>
                  )}

                  <form onSubmit={handleResumeUpload} className="upload-zone">
                    <UploadCloud size={32} color="#4f46e5" style={{ marginBottom: '10px' }} />
                    <p style={{ margin: '0 0 12px', fontSize: '14px', color: 'var(--text-muted)' }}>
                      {file ? `Selected: ${file.name}` : 'Select a PDF resume file to upload'}
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
                      <input type="file" accept="application/pdf" onChange={handleFileChange} />
                      <button type="submit" className="primary-btn" disabled={uploading}>
                        {uploading ? 'Uploading...' : 'Upload PDF'}
                      </button>
                    </div>
                  </form>
                </div>

                <div className="card">
                  <div className="card-header">
                    <h3>Placement Readiness Checklist</h3>
                  </div>
                  <div className="checklist-item">
                    <CheckCircle2 size={18} color={user?.resume ? '#059669' : '#cbd5e1'} />
                    <span>PDF Resume uploaded to portal</span>
                  </div>
                  <div className="checklist-item">
                    <CheckCircle2 size={18} color={totalApps > 0 ? '#059669' : '#cbd5e1'} />
                    <span>At least 1 job application logged</span>
                  </div>
                  <div className="checklist-item">
                    <CheckCircle2 size={18} color="#cbd5e1" />
                    <span>Include live project & GitHub links</span>
                  </div>
                  <div className="checklist-item">
                    <CheckCircle2 size={18} color="#cbd5e1" />
                    <span>Keep resume concise (1 page for freshers)</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </main>
      </div>

      {/* Add Application Modal */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Log New Application</h3>
              <button className="icon-delete-btn" onClick={() => setIsModalOpen(false)}>
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleAddCompany}>
              <div className="form-group">
                <label>Company Name</label>
                <input
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleInputChange}
                  placeholder="e.g., Google, TCS, Infosys"
                  required
                />
              </div>
              <div className="form-group">
                <label>Role / Position</label>
                <input
                  type="text"
                  name="role"
                  value={formData.role}
                  onChange={handleInputChange}
                  placeholder="e.g., Software Engineer Intern"
                  required
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
                <button
                  type="button"
                  className="filter-select"
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="primary-btn">
                  Add to Tracker
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

export default Dashboard;