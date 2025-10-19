import React from 'react';
import { Incident } from '../../../types';
import StatusBadge from '../StatusCard/StatusBadge';
import Button from '../../ui/Button/Button';
import { FaMapMarkerAlt, FaCalendar, FaEye, FaEdit, FaTrash } from 'react-icons/fa';
import './ReportCard.css';

interface ReportCardProps {
  incident: Incident;
  onView: (incident: Incident) => void;
  onEdit: (incident: Incident) => void;
  onDelete: (incident: Incident) => void;
  canEdit?: boolean;
  canDelete?: boolean;
}

const ReportCard: React.FC<ReportCardProps> = ({
  incident,
  onView,
  onEdit,
  onDelete,
  canEdit = true,
  canDelete = true
}) => {
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getTypeIcon = (type: string) => {
    return type === 'red-flag' ? '🚩' : '⚙️';
  };

  return (
    <div className="report-card">
      <div className="report-card__header">
        <div className="report-card__type">
          <span className="report-card__type-icon">
            {getTypeIcon(incident.type)}
          </span>
          <span className="report-card__type-text">
            {incident.type === 'red-flag' ? 'Red Flag' : 'Intervention'}
          </span>
        </div>
        <StatusBadge status={incident.status} />
      </div>

      <div className="report-card__body">
        <h3 className="report-card__title">{incident.title}</h3>
        <p className="report-card__comment">{incident.comment}</p>
        
        <div className="report-card__meta">
          <div className="report-card__meta-item">
            <FaMapMarkerAlt className="report-card__meta-icon" />
            <span>{incident.location}</span>
          </div>
          <div className="report-card__meta-item">
            <FaCalendar className="report-card__meta-icon" />
            <span>{formatDate(incident.createdOn)}</span>
          </div>
        </div>
      </div>

      <div className="report-card__footer">
        <Button
          variant="secondary"
          size="small"
          onClick={() => onView(incident)}
          className="report-card__action"
        >
          <FaEye />
          View
        </Button>
        
        {canEdit && incident.status === 'draft' && (
          <Button
            variant="secondary"
            size="small"
            onClick={() => onEdit(incident)}
            className="report-card__action"
          >
            <FaEdit />
            Edit
          </Button>
        )}
        
        {canDelete && incident.status === 'draft' && (
          <Button
            variant="danger"
            size="small"
            onClick={() => onDelete(incident)}
            className="report-card__action"
          >
            <FaTrash />
            Delete
          </Button>
        )}
      </div>
    </div>
  );
};

export default ReportCard;