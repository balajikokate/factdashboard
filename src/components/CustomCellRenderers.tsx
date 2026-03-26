import React, { useState } from 'react';
import { ICellRendererParams } from 'ag-grid-community';
import { Box, Typography, Chip, Avatar, LinearProgress, alpha, Fade } from '@mui/material';
import { CheckCircle, Cancel, LocationOn } from '@mui/icons-material';

export const StatusCellRenderer = (props: ICellRendererParams) => {
  const isActive = props.value;
  return (
    <Chip 
      label={isActive ? 'Active' : 'Inactive'} 
      color={isActive ? 'success' : 'default'}
      size="small"
      icon={isActive ? <CheckCircle sx={{ fontSize: 16 }} /> : <Cancel sx={{ fontSize: 16 }} />}
      sx={{ 
        fontWeight: 600,
        '& .MuiChip-icon': { fontSize: 16 }
      }}
    />
  );
};

export const SkillsCellRenderer = (props: ICellRendererParams) => {
  const skills = props.value || [];
  const [showAll, setShowAll] = useState(false);
  const displaySkills = showAll ? skills : skills.slice(0, 3);
  
  return (
    <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', alignItems: 'center' }}>
      {displaySkills.map((skill: string, idx: number) => (
        <Chip 
          key={idx} 
          label={skill} 
          size="small" 
          variant="outlined"
          sx={{ 
            fontSize: '0.7rem',
            height: 24,
            '&:hover': {
              backgroundColor: '#667eea',
              color: 'white',
              borderColor: '#667eea'
            }
          }}
        />
      ))}
      {skills.length > 3 && !showAll && (
        <Chip 
          label={`+${skills.length - 3}`} 
          size="small" 
          variant="outlined"
          onClick={() => setShowAll(true)}
          sx={{ cursor: 'pointer', fontWeight: 600 }}
        />
      )}
      {showAll && skills.length > 3 && (
        <Chip 
          label="Show less" 
          size="small" 
          variant="outlined"
          onClick={() => setShowAll(false)}
          sx={{ cursor: 'pointer' }}
        />
      )}
    </Box>
  );
};

export const PerformanceCellRenderer = (props: ICellRendererParams) => {
  const rating = props.value;
  const percentage = (rating / 5) * 100;
  const getColor = () => {
    if (rating >= 4.5) return '#4caf50';
    if (rating >= 3.5) return '#ff9800';
    return '#f44336';
  };
  
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      <Box sx={{ flex: 1 }}>
        <LinearProgress 
          variant="determinate" 
          value={percentage} 
          sx={{ 
            height: 8, 
            borderRadius: 4,
            backgroundColor: '#e0e0e0',
            '& .MuiLinearProgress-bar': {
              backgroundColor: getColor(),
              borderRadius: 4
            }
          }}
        />
      </Box>
      <Typography variant="body2" sx={{ fontWeight: 700, color: getColor(), minWidth: 35 }}>
        {rating.toFixed(1)}
      </Typography>
    </Box>
  );
};

export const NameCellRenderer = (props: ICellRendererParams) => {
  const { firstName, lastName, email } = props.data;
  const [showEmail, setShowEmail] = useState(false);
  
  return (
    <Box 
      sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}
      onMouseEnter={() => setShowEmail(true)}
      onMouseLeave={() => setShowEmail(false)}
    >
      <Avatar sx={{ width: 36, height: 36, bgcolor: '#667eea' }}>
        {firstName[0]}{lastName[0]}
      </Avatar>
      <Box>
        <Typography variant="body2" sx={{ fontWeight: 600 }}>
          {firstName} {lastName}
        </Typography>
        <Fade in={showEmail}>
          <Typography variant="caption" color="textSecondary" sx={{ fontSize: '0.7rem' }}>
            {email}
          </Typography>
        </Fade>
      </Box>
    </Box>
  );
};

export const SalaryCellRenderer = (props: ICellRendererParams) => {
  const salary = props.value;
  return (
    <Box>
      <Typography variant="body2" sx={{ fontWeight: 700, color: '#2e7d32' }}>
        ${salary?.toLocaleString()}
      </Typography>
      <Typography variant="caption" color="textSecondary">
        /year
      </Typography>
    </Box>
  );
};

export const ProgressBarRenderer = (props: ICellRendererParams) => {
  const value = props.value;
  const percentage = (value / 100) * 100;
  
  return (
    <Box sx={{ width: '100%' }}>
      <LinearProgress 
        variant="determinate" 
        value={percentage} 
        sx={{ 
          height: 6, 
          borderRadius: 3,
          backgroundColor: '#e0e0e0',
          '& .MuiLinearProgress-bar': {
            backgroundColor: percentage > 80 ? '#4caf50' : percentage > 50 ? '#ff9800' : '#f44336',
            borderRadius: 3
          }
        }}
      />
      <Typography variant="caption" sx={{ fontSize: '0.7rem', mt: 0.5, display: 'block' }}>
        {value} / 100
      </Typography>
    </Box>
  );
};

export const LocationCellRenderer = (props: ICellRendererParams) => {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
      <LocationOn sx={{ fontSize: 14, color: '#667eea' }} />
      <Typography variant="body2">{props.value}</Typography>
    </Box>
  );
};

export const ManagerCellRenderer = (props: ICellRendererParams) => {
  return props.value ? (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
      <Avatar sx={{ width: 24, height: 24, bgcolor: '#764ba2', fontSize: '0.75rem' }}>
        {props.value.charAt(0)}
      </Avatar>
      <Typography variant="body2">{props.value}</Typography>
    </Box>
  ) : (
    <Chip label="Executive" size="small" variant="outlined" />
  );
};

export const DepartmentCellRenderer = (props: ICellRendererParams) => {
  return (
    <Chip 
      label={props.value} 
      size="small" 
      variant="filled"
      sx={{ 
        backgroundColor: alpha('#667eea', 0.1),
        color: '#667eea',
        fontWeight: 600
      }}
    />
  );
};