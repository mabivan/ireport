
import React, { useMemo, useState } from 'react';
import {
  FaFlag,
  FaTools,
  FaCheckCircle,
  FaClock,
  FaTimesCircle,
  FaChartBar,
  FaSearch,
  FaPlus,
  FaUserShield,
  FaBell,
  FaUsers,
  FaDownload,
  FaEye,
  FaEdit,
  FaTrash,
  FaFilter,
  FaCog,
  FaChartLine,
  FaMapMarkerAlt,
} from 'react-icons/fa';
import Layout from '../../components/Layout/Layout';
import StatCard from '../../components/common/StatCard/StatCard';
import ReportCard from '../../components/common/ReportCard/ReportCard';
import { mockIncidents, mockStats, mockUsers } from '../../data/mockData';
import { Incident, User } from '../../types';
import './Dashboard.css';

const Dashboard: React.FC = () => {
  const [role, setRole] = useState<'user' | 'admin'>('admin');
  const [searchQuery, setSearchQuery] = useState('');
  const [userName] = useState('Marc');
  const [selectedReports, setSelectedReports] = useState<number[]>([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [dateRange, setDateRange] = useState('7days');

  // Filter incidents based on search and filters
  const filteredIncidents = useMemo(() => {
    return mockIncidents.filter((incident) => {
      const matchesSearch = [incident.title, incident.comment, incident.category || '', incident.status]
        .join(' ')
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || incident.status.toLowerCase() === statusFilter;
  const matchesCategory = categoryFilter === 'all' || (String(incident.category).toLowerCase() === categoryFilter);
      
      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [searchQuery, statusFilter, categoryFilter]);

  // Calculate stats based on filters
  const calculatedStats = useMemo(() => {
    const total = filteredIncidents.length;
  const redFlags = filteredIncidents.filter(i => (i.category ? i.category === 'red-flag' : false)).length;
  const interventions = filteredIncidents.filter(i => (i.category ? i.category === 'intervention' : false)).length;
    const resolved = filteredIncidents.filter(i => i.status === 'resolved').length;
  const pending = filteredIncidents.filter(i => i.status === 'draft' || i.status === 'under investigation').length;
    const rejected = filteredIncidents.filter(i => i.status === 'rejected').length;

    return {
      totalReports: total,
      redFlags,
      interventions,
      resolved,
      pending,
      rejected
    };
  }, [filteredIncidents]);

  const toggleRole = () => setRole((r) => (r === 'user' ? 'admin' : 'user'));

  const handleView = (incident: Incident) => {
    console.log('View', incident.id);
  };

  const handleEdit = (incident: Incident) => {
    console.log('Edit', incident.id);
  };

  const handleDelete = (incident: Incident) => {
    if (window.confirm('Are you sure you want to delete this report?')) {
      console.log('Delete', incident.id);
    }
  };

  const handleSelectReport = (id: number, checked: boolean) => {
    setSelectedReports((prev) =>
      checked ? [...prev, id] : prev.filter((x) => x !== id)
    );
  };

  const handleBulkAction = (action: string) => {
    if (selectedReports.length === 0) {
      alert('Please select at least one report');
      return;
    }
    console.log(`${action} reports:`, selectedReports);
  };

  const handleToggleUserActive = (user: User) => {
    console.log('Toggle active for', user.id);
  };

  const handleExportData = (type: string) => {
    console.log(`Export ${type} data`);
  };

  return (
    <Layout
      onSearch={setSearchQuery}
      searchQuery={searchQuery}
      userName={userName}
    >
      <div className="dashboard container">
        {/* Header */}
        <div className="dashboard__header">
          <div className="dashboard__header-main">
            <h1 className="dashboard__title">Welcome To Our Dashboard</h1>
            <p className="dashboard__subtitle">
              {role === 'admin' ? 'Administrator Panel' : 'Citizen Reporter Portal'}
            </p>
          </div>

          <div className="dashboard__header-actions">
            <div className="search-container">
              <FaSearch className="search-icon" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search reports, categories, locations..."
                className="search-input"
                aria-label="Search"
              />
            </div>

            <button
              className="btn btn-outline role-toggle"
              onClick={toggleRole}
              title="Toggle role"
            >
              <FaUserShield className="icon" />
              <span>{role === 'user' ? 'Switch to Admin' : 'Switch to User'}</span>
            </button>

            <button className="btn btn-ghost notifications">
              <FaBell className="icon" />
              <span className="notif-badge">3</span>
            </button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="dashboard__stats">
          <StatCard
            title="Total Reports"
            value={calculatedStats.totalReports}
            icon={<FaChartBar />}
            color="primary"
            trend={12}
          />
          <StatCard
            title="Red Flags"
            value={calculatedStats.redFlags}
            icon={<FaFlag />}
            color="danger"
            trend={8}
          />
          <StatCard
            title="Interventions"
            value={calculatedStats.interventions}
            icon={<FaTools />}
            color="warning"
            trend={4}
          />
          <StatCard
            title="Resolved"
            value={calculatedStats.resolved}
            icon={<FaCheckCircle />}
            color="success"
            trend={15}
          />
          <StatCard
            title="Under Review"
            value={calculatedStats.pending}
            icon={<FaClock />}
            color="warning"
            trend={-5}
          />
          <StatCard
            title="Rejected"
            value={calculatedStats.rejected}
            icon={<FaTimesCircle />}
            color="danger"
            trend={2}
          />
        </div>

        {/* Filter Bar */}
        <div className="filter-bar">
          <div className="filter-group">
            <label>Status</label>
            <select 
              value={statusFilter} 
              onChange={(e) => setStatusFilter(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Status</option>
              <option value="draft">Draft</option>
              <option value="pending">Under Investigation</option>
              <option value="resolved">Resolved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Category</label>
            <select 
              value={categoryFilter} 
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Categories</option>
              <option value="red-flag">Red Flag</option>
              <option value="intervention">Intervention</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Date Range</label>
            <select 
              value={dateRange} 
              onChange={(e) => setDateRange(e.target.value)}
              className="filter-select"
            >
              <option value="7days">Last 7 Days</option>
              <option value="30days">Last 30 Days</option>
              <option value="90days">Last 90 Days</option>
              <option value="all">All Time</option>
            </select>
          </div>

          <div className="filter-actions">
            <button className="btn btn-ghost">
              <FaFilter />
              More Filters
            </button>
            <button 
              className="btn btn-primary"
              onClick={() => handleExportData('reports')}
            >
              <FaDownload />
              Export
            </button>
          </div>
        </div>

        {/* MAIN GRID */}
        <div className="dashboard__grid">
          {/* Reports Section */}
          <div className="panel reports-panel">
            <div className="panel__header">
              <h2>Recent Reports</h2>
              <div className="panel__header-info">
                <span className="record-count">
                  {filteredIncidents.length} records found
                </span>
              </div>
            </div>

            {/* User View - Card Layout */}
            {role === 'user' && (
              <>
                <div className="report-cards">
                  {filteredIncidents.slice(0, 6).map((incident) => (
                    <ReportCard
                      key={incident.id}
                      incident={incident}
                      onView={handleView}
                      onEdit={handleEdit}
                      onDelete={handleDelete}
                    />
                  ))}
                </div>

                {filteredIncidents.length === 0 && (
                  <div className="empty-state">
                    <FaFlag className="empty-icon" />
                    <h3>No reports found</h3>
                    <p>Try adjusting your filters or create a new report</p>
                    <button className="btn btn-primary">
                      <FaPlus />
                      Create First Report
                    </button>
                  </div>
                )}

                <div className="panel__footer">
                  <button className="btn btn-outline">
                    View All Reports
                  </button>
                  <div className="pagination">
                    <span>Showing 1-6 of {filteredIncidents.length}</span>
                  </div>
                </div>
              </>
            )}

            {/* Admin View - Table Layout */}
            {role === 'admin' && (
              <>
                <div className="table-responsive">
                  <table className="reports-table">
                    <thead>
                      <tr>
                        <th>
                          <input
                            type="checkbox"
                            onChange={(e) =>
                              e.target.checked
                                ? setSelectedReports(filteredIncidents.map((r) => r.id))
                                : setSelectedReports([])
                            }
                            checked={
                              selectedReports.length > 0 &&
                              selectedReports.length === filteredIncidents.length
                            }
                          />
                        </th>
                        <th>ID</th>
                        <th>Title & Description</th>
                        <th>Type</th>
                        <th>Status</th>
                        <th>Location</th>
                        <th>Date</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredIncidents.map((incident) => (
                        <tr key={incident.id}>
                          <td>
                            <input
                              type="checkbox"
                              checked={selectedReports.includes(incident.id)}
                              onChange={(e) =>
                                handleSelectReport(incident.id, e.target.checked)
                              }
                            />
                          </td>
                          <td className="id-col">#{incident.id}</td>
                          <td>
                            <div className="report-title">{incident.title}</div>
                            <div className="report-description">
                              {incident.comment.substring(0, 60)}...
                            </div>
                          </td>
                          <td>
                            <span className={`type-tag type-${incident.category ? incident.category.toLowerCase() : 'unknown'}`}>
                              {incident.category || 'Unknown'}
                            </span>
                          </td>
                          <td>
                            <span className={`status-tag status-${incident.status.toLowerCase()}`}>
                              {incident.status}
                            </span>
                          </td>
                          <td>
                            <div className="location-cell">
                              <FaMapMarkerAlt />
                              {incident.location || 'Unknown'}
                            </div>
                          </td>
                          <td className="date-col">
                            {(incident.date ? new Date(incident.date) : incident.createdOn).toLocaleDateString()}
                          </td>
                          <td className="actions-col">
                            <div className="action-buttons">
                              <button
                                className="icon-btn view"
                                onClick={() => handleView(incident)}
                                title="View details"
                              >
                                <FaEye />
                              </button>
                              <button
                                className="icon-btn edit"
                                onClick={() => handleEdit(incident)}
                                title="Edit report"
                              >
                                <FaEdit />
                              </button>
                              <button
                                className="icon-btn delete"
                                onClick={() => handleDelete(incident)}
                                title="Delete report"
                              >
                                <FaTrash />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {filteredIncidents.length === 0 && (
                  <div className="empty-state">
                    <FaChartBar className="empty-icon" />
                    <h3>No reports match your criteria</h3>
                    <p>Try changing your filters or check back later for new submissions</p>
                  </div>
                )}

                <div className="panel__footer">
                  <div className="bulk-actions">
                    <select 
                      className="bulk-select"
                      onChange={(e) => handleBulkAction(e.target.value)}
                      defaultValue=""
                    >
                      <option value="" disabled>Bulk Actions</option>
                      <option value="resolve">Mark as Resolved</option>
                      <option value="investigate">Mark Under Investigation</option>
                      <option value="reject">Reject Selected</option>
                      <option value="export">Export Selected</option>
                    </select>
                    <span className="selected-count">
                      {selectedReports.length} selected
                    </span>
                  </div>
                  
                  <div className="pagination">
                    <button className="btn btn-ghost">Previous</button>
                    <span>Page 1 of 1</span>
                    <button className="btn btn-ghost">Next</button>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Sidebar */}
          <aside className="dashboard__sidebar">
            {/* User Profile Card */}
            <div className="panel profile-card">
              <div className="profile-header">
                <div className="avatar">M</div>
                <div className="profile-info">
                  <h3>{userName}</h3>
                  <p className="user-role">{role === 'admin' ? 'Administrator' : 'Citizen Reporter'}</p>
                  <span className="user-status active">● Active</span>
                </div>
              </div>
              <div className="profile-stats">
                <div className="stat">
                  <span className="stat-value">{mockStats.totalReports}</span>
                  <span className="stat-label">Reports</span>
                </div>
                <div className="stat">
                  <span className="stat-value">{mockStats.resolved}</span>
                  <span className="stat-label">Resolved</span>
                </div>
                <div className="stat">
                  <span className="stat-value">98%</span>
                  <span className="stat-label">Accuracy</span>
                </div>
              </div>
              <div className="profile-actions">
                <button className="btn btn-primary full">
                  <FaPlus />
                  New Report
                </button>
                <button className="btn btn-outline full">
                  <FaCog />
                  Settings
                </button>
              </div>
            </div>

            {/* Analytics Overview */}
            <div className="panel analytics-card">
              <div className="analytics-header">
                <h3>Report Analytics</h3>
                <span className="muted">Last 30 days</span>
              </div>
              
              <div className="analytics-chart">
                <svg viewBox="0 0 100 40" className="sparkline" preserveAspectRatio="none">
                  <polyline
                    fill="rgba(30, 64, 175, 0.2)"
                    stroke="#1e40af"
                    strokeWidth="2"
                    points="0,35 15,28 30,22 45,18 60,25 75,15 85,20 100,12"
                  />
                </svg>
              </div>
              
              <div className="analytics-stats">
                <div className="analytics-metric">
                  <span className="metric-value">+12%</span>
                  <span className="metric-label">Report Volume</span>
                </div>
                <div className="analytics-metric">
                  <span className="metric-value">3.2d</span>
                  <span className="metric-label">Avg. Response</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="panel quick-actions-card">
              <h3>Quick Actions</h3>
              <div className="action-buttons-grid">
                <button className="action-btn">
                  <FaPlus />
                  <span>New Report</span>
                </button>
                <button className="action-btn">
                  <FaChartLine />
                  <span>Analytics</span>
                </button>
                <button className="action-btn">
                  <FaUsers />
                  <span>Users</span>
                </button>
                <button className="action-btn">
                  <FaDownload />
                  <span>Export</span>
                </button>
                <button className="action-btn">
                  <FaFlag />
                  <span>Red Flags</span>
                </button>
                <button className="action-btn">
                  <FaTools />
                  <span>Interventions</span>
                </button>
              </div>
            </div>

            {/* Admin Only Sections */}
            {role === 'admin' && (
              <>
                {/* Recent Users */}
                <div className="panel users-card">
                  <div className="card-header">
                    <h3>Recent Users</h3>
                    <button className="btn btn-ghost small">View All</button>
                  </div>
                  <div className="users-list">
                    {mockUsers.slice(0, 4).map((user) => (
                      <div key={user.id} className="user-item">
                        <div className="user-avatar">{user.name[0]}</div>
                        <div className="user-details">
                          <span className="user-name">{user.name}</span>
                          <span className="user-email">{user.email}</span>
                        </div>
                        <div className="user-status">
                          <span className={`status-dot ${user.active ? 'active' : 'inactive'}`} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* System Notifications */}
                <div className="panel notifications-card">
                  <div className="card-header">
                    <h3>Notifications</h3>
                    <span className="muted">3 unread</span>
                  </div>
                  <div className="notifications-list">
                    <div className="notification-item unread">
                      <div className="notification-icon">
                        <FaFlag />
                      </div>
                      <div className="notification-content">
                        <p>New red flag reported in Central District</p>
                        <span className="notification-time">2 min ago</span>
                      </div>
                    </div>
                    <div className="notification-item">
                      <div className="notification-icon">
                        <FaCheckCircle />
                      </div>
                      <div className="notification-content">
                        <p>Report #284 has been resolved</p>
                        <span className="notification-time">1 hour ago</span>
                      </div>
                    </div>
                    <div className="notification-item">
                      <div className="notification-icon">
                        <FaUsers />
                      </div>
                      <div className="notification-content">
                        <p>New user registered: alice@example.com</p>
                        <span className="notification-time">3 hours ago</span>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </aside>
        </div>

        {/* Floating Action Button */}
        <button
          className="floating-create-btn"
          title="Create new report"
          onClick={() => console.log('Create new report')}
        >
          <FaPlus />
        </button>
      </div>
    </Layout>
  );
};

export default Dashboard;