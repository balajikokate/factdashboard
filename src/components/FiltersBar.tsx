import React from 'react';
import {
  Box,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  IconButton,
  Tooltip,
  ToggleButton,
  ToggleButtonGroup,
  alpha
} from '@mui/material';
import { Search, FilterList, Refresh } from '@mui/icons-material';

interface FiltersBarProps {
  quickFilterText: string;
  onQuickFilterChange: (value: string) => void;
  departmentFilter: string;
  onDepartmentFilterChange: (value: string) => void;
  locationFilter: string;
  onLocationFilterChange: (value: string) => void;
  statusFilter: string;
  onStatusFilterChange: (value: string) => void;
  performanceFilter: string;
  onPerformanceFilterChange: (value: string) => void;
  departments: string[];
  locations: string[];
  density: 'compact' | 'normal' | 'comfortable';
  onDensityChange: (value: 'compact' | 'normal' | 'comfortable') => void;
  onApplyFilters: () => void;
  onResetFilters: () => void;
}

export const FiltersBar: React.FC<FiltersBarProps> = ({
  quickFilterText,
  onQuickFilterChange,
  departmentFilter,
  onDepartmentFilterChange,
  locationFilter,
  onLocationFilterChange,
  statusFilter,
  onStatusFilterChange,
  performanceFilter,
  onPerformanceFilterChange,
  departments,
  locations,
  density,
  onDensityChange,
  onApplyFilters,
  onResetFilters
}) => {
  return (
    <Box display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={2} mb={3}>
      <TextField
        size="small"
        placeholder="Search employees..."
        value={quickFilterText}
        onChange={(e) => onQuickFilterChange(e.target.value)}
        sx={{ minWidth: 250 }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Search />
            </InputAdornment>
          ),
        }}
      />
      
      <FormControl size="small" sx={{ minWidth: 130 }}>
        <InputLabel>Department</InputLabel>
        <Select value={departmentFilter} onChange={(e) => onDepartmentFilterChange(e.target.value)} label="Department">
          {departments.map(dept => (
            <MenuItem key={dept} value={dept}>
              {dept === 'all' ? 'All Departments' : dept}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      
      <FormControl size="small" sx={{ minWidth: 130 }}>
        <InputLabel>Location</InputLabel>
        <Select value={locationFilter} onChange={(e) => onLocationFilterChange(e.target.value)} label="Location">
          {locations.map(loc => (
            <MenuItem key={loc} value={loc}>
              {loc === 'all' ? 'All Locations' : loc}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      
      <FormControl size="small" sx={{ minWidth: 120 }}>
        <InputLabel>Status</InputLabel>
        <Select value={statusFilter} onChange={(e) => onStatusFilterChange(e.target.value)} label="Status">
          <MenuItem value="all">All Status</MenuItem>
          <MenuItem value="active">Active</MenuItem>
          <MenuItem value="inactive">Inactive</MenuItem>
        </Select>
      </FormControl>
      
      <FormControl size="small" sx={{ minWidth: 140 }}>
        <InputLabel>Performance</InputLabel>
        <Select value={performanceFilter} onChange={(e) => onPerformanceFilterChange(e.target.value)} label="Performance">
          <MenuItem value="all">All Ratings</MenuItem>
          <MenuItem value="high">High (4.0+)</MenuItem>
          <MenuItem value="medium">Medium (3.0-4.0)</MenuItem>
          <MenuItem value="low">Low (&lt;3.0)</MenuItem>
        </Select>
      </FormControl>
      
      <ToggleButtonGroup value={density} exclusive onChange={(e, val) => val && onDensityChange(val as any)} size="small">
        <ToggleButton value="compact">Compact</ToggleButton>
        <ToggleButton value="normal">Normal</ToggleButton>
        <ToggleButton value="comfortable">Comfortable</ToggleButton>
      </ToggleButtonGroup>
      
      <Tooltip title="Apply Filters">
        <IconButton onClick={onApplyFilters} color="primary" sx={{ bgcolor: alpha('#667eea', 0.1) }}>
          <FilterList />
        </IconButton>
      </Tooltip>
      
      <Tooltip title="Reset All">
        <IconButton onClick={onResetFilters} color="secondary">
          <Refresh />
        </IconButton>
      </Tooltip>
    </Box>
  );
};