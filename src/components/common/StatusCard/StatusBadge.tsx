import React from 'react';
import './StatusBadge.css';

interface StatusBadgeProps {
  status: 'draft' | 'under investigation' | 'resolved' | 'rejected';
  size?: 'small' | 'medium';
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'medium' }) => {
  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'draft':
        return { label: 'Draft', className: 'status-badge--draft' };
      case 'under investigation':
        return { label: 'Under Investigation', className: 'status-badge--investigating' };
      case 'resolved':
        return { label: 'Resolved', className: 'status-badge--resolved' };
      case 'rejected':
        return { label: 'Rejected', className: 'status-badge--rejected' };
      default:
        return { label: status, className: '' };
    }
  };

  const config = getStatusConfig(status);

  return (
    <span className={`status-badge status-badge--${size} ${config.className}`}>
      {config.label}
    </span>
  );
};

export default StatusBadge;