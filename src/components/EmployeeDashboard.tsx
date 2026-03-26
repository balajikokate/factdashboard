import React, { useState, useMemo, useCallback, useRef } from 'react';
import { AgGridReact } from 'ag-grid-react';
import { ColDef, ValueFormatterParams, GridReadyEvent, GridApi, ICellRendererParams } from 'ag-grid-community';
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import { Box, Paper, Typography, IconButton, Tooltip, Chip, Button, Stack, alpha, Grow, Snackbar, Alert } from '@mui/material';
import { Dashboard as DashboardIcon, Download, Refresh, Settings, Fullscreen, FullscreenExit, GridView, Edit as EditIcon, PersonAdd, FileCopy, Delete } from '@mui/icons-material';
import { employeeData } from '../data/employeeData';
import { Employee } from '../types/employee';

import { StatsCards } from './StatsCards';
import { EnhancedCharts } from './EnhancedCharts';
import { FiltersBar } from './FiltersBar';
import { SettingsDrawer } from './SettingsDrawer';
import {
  StatusCellRenderer,
  SkillsCellRenderer,
  PerformanceCellRenderer,
  NameCellRenderer,
  SalaryCellRenderer,
  LocationCellRenderer,
  ManagerCellRenderer,
  DepartmentCellRenderer
} from './CustomCellRenderers';

ModuleRegistry.registerModules([AllCommunityModule]);

const EmployeeDashboard: React.FC = () => {
  const [rowData] = useState<Employee[]>(employeeData);
  const [quickFilterText, setQuickFilterText] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [locationFilter, setLocationFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [performanceFilter, setPerformanceFilter] = useState('all');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as any });
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [density, setDensity] = useState<'compact' | 'normal' | 'comfortable'>('normal');
  const [showCharts, setShowCharts] = useState(true);
  const [animationSpeed] = useState(500);
  const [fullscreen, setFullscreen] = useState(false);
  const [selectedRows, setSelectedRows] = useState<Employee[]>([]);
  
  const gridApi = useRef<GridApi | null>(null);

  const columnDefs = useMemo<ColDef[]>(() => [
    {
      headerName: 'Employee',
      field: 'firstName',
      width: 260,
      pinned: 'left',
      cellRenderer: NameCellRenderer,
      valueGetter: (params) => `${params.data.firstName} ${params.data.lastName}`,
      filter: 'agTextColumnFilter',
      lockPinned: true
    },
    {
      field: 'department',
      headerName: 'Department',
      width: 140,
      filter: 'agTextColumnFilter',
      cellRenderer: DepartmentCellRenderer,
      enableRowGroup: true
    },
    {
      field: 'position',
      headerName: 'Position',
      width: 190,
      filter: 'agTextColumnFilter',
      cellStyle: { fontWeight: 500 }
    },
    {
      field: 'salary',
      headerName: 'Salary',
      width: 140,
      type: 'numericColumn',
      cellRenderer: SalaryCellRenderer,
      filter: 'agNumberColumnFilter',
      enableValue: true,
      aggFunc: 'sum'
    },
    {
      field: 'hireDate',
      headerName: 'Hire Date',
      width: 120,
      filter: 'agDateColumnFilter',
      valueFormatter: (params: ValueFormatterParams) => {
        const date = new Date(params.value);
        return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
      }
    },
    {
      field: 'age',
      headerName: 'Age',
      width: 80,
      type: 'numericColumn',
      filter: 'agNumberColumnFilter'
    },
    {
      field: 'location',
      headerName: 'Location',
      width: 130,
      filter: 'agTextColumnFilter',
      cellRenderer: LocationCellRenderer
    },
    {
      field: 'performanceRating',
      headerName: 'Performance',
      width: 150,
      cellRenderer: PerformanceCellRenderer,
      filter: 'agNumberColumnFilter',
      enableRowGroup: true,
      enableValue: true
    },
    {
      field: 'projectsCompleted',
      headerName: 'Projects',
      width: 110,
      type: 'numericColumn',
      filter: 'agNumberColumnFilter'
    },
    {
      field: 'isActive',
      headerName: 'Status',
      width: 110,
      cellRenderer: StatusCellRenderer,
      filter: 'agTextColumnFilter'
    },
    {
      field: 'skills',
      headerName: 'Skills',
      width: 240,
      cellRenderer: SkillsCellRenderer,
      filter: 'agTextColumnFilter'
    },
    {
      field: 'manager',
      headerName: 'Manager',
      width: 160,
      filter: 'agTextColumnFilter',
      cellRenderer: ManagerCellRenderer
    }
  ], []);

  const defaultColDef = useMemo(() => ({
    sortable: true,
    filter: true,
    resizable: true,
    editable: false,
    enableRowGroup: true,
    enablePivot: true,
    enableValue: true,
    floatingFilter: true
  }), []);

  const rowHeight = useMemo(() => {
    switch(density) {
      case 'compact': return 40;
      case 'comfortable': return 56;
      default: return 48;
    }
  }, [density]);

  const statistics = useMemo(() => {
    const totalEmployees = rowData.length;
    const activeEmployees = rowData.filter(emp => emp.isActive).length;
    const avgSalary = rowData.reduce((sum, emp) => sum + emp.salary, 0) / totalEmployees;
    const avgPerformance = rowData.reduce((sum, emp) => sum + emp.performanceRating, 0) / totalEmployees;
    const totalProjects = rowData.reduce((sum, emp) => sum + emp.projectsCompleted, 0);
    const avgAge = rowData.reduce((sum, emp) => sum + emp.age, 0) / totalEmployees;
    
    const deptStats = rowData.reduce((acc: any, emp) => {
      if (!acc[emp.department]) {
        acc[emp.department] = {
          count: 0,
          totalSalary: 0,
          totalPerformance: 0,
          totalProjects: 0,
          totalAge: 0
        };
      }
      acc[emp.department].count++;
      acc[emp.department].totalSalary += emp.salary;
      acc[emp.department].totalPerformance += emp.performanceRating;
      acc[emp.department].totalProjects += emp.projectsCompleted;
      acc[emp.department].totalAge += emp.age;
      return acc;
    }, {});
    
    const departmentData = Object.entries(deptStats).map(([name, stats]: [string, any]) => ({
      name,
      count: stats.count,
      avgSalary: stats.totalSalary / stats.count,
      avgPerformance: stats.totalPerformance / stats.count,
      totalProjects: stats.totalProjects,
      avgAge: stats.totalAge / stats.count
    }));
    
    const locationStats = rowData.reduce((acc: any, emp) => {
      if (!acc[emp.location]) {
        acc[emp.location] = { count: 0, totalSalary: 0, totalPerformance: 0 };
      }
      acc[emp.location].count++;
      acc[emp.location].totalSalary += emp.salary;
      acc[emp.location].totalPerformance += emp.performanceRating;
      return acc;
    }, {});
    
    const locationData = Object.entries(locationStats).map(([name, stats]: [string, any]) => ({
      name,
      count: stats.count,
      avgSalary: stats.totalSalary / stats.count,
      avgPerformance: stats.totalPerformance / stats.count
    }));
    
    const performanceDistribution = [
      { range: 'Excellent (4.5-5.0)', count: rowData.filter(emp => emp.performanceRating >= 4.5).length, color: '#4caf50' },
      { range: 'Good (4.0-4.5)', count: rowData.filter(emp => emp.performanceRating >= 4.0 && emp.performanceRating < 4.5).length, color: '#8bc34a' },
      { range: 'Average (3.5-4.0)', count: rowData.filter(emp => emp.performanceRating >= 3.5 && emp.performanceRating < 4.0).length, color: '#ff9800' },
      { range: 'Needs Improvement (<3.5)', count: rowData.filter(emp => emp.performanceRating < 3.5).length, color: '#f44336' }
    ];
    
    const salaryRanges = [
      { range: '< $60k', count: rowData.filter(emp => emp.salary < 60000).length },
      { range: '$60k - $80k', count: rowData.filter(emp => emp.salary >= 60000 && emp.salary < 80000).length },
      { range: '$80k - $100k', count: rowData.filter(emp => emp.salary >= 80000 && emp.salary < 100000).length },
      { range: '$100k - $150k', count: rowData.filter(emp => emp.salary >= 100000 && emp.salary < 150000).length },
      { range: '$150k+', count: rowData.filter(emp => emp.salary >= 150000).length }
    ];
    
    return {
      totalEmployees,
      activeEmployees,
      avgSalary,
      avgPerformance,
      totalProjects,
      avgAge,
      departmentData,
      locationData,
      performanceDistribution,
      salaryRanges,
      activeRate: (activeEmployees / totalEmployees) * 100
    };
  }, [rowData]);

  const statsCards = [
    { title: 'Total Employees', value: statistics.totalEmployees, subtext: `${statistics.activeEmployees} active`, icon: DashboardIcon, color: '#667eea', trend: '+12%', trendUp: true },
    { title: 'Average Salary', value: `$${Math.round(statistics.avgSalary).toLocaleString()}`, subtext: 'Competitive market rate', icon: DashboardIcon, color: '#4caf50', trend: '+5.2%', trendUp: true },
    { title: 'Avg Performance', value: `${statistics.avgPerformance.toFixed(1)}/5.0`, subtext: 'Strong team performance', icon: DashboardIcon, color: '#ff9800', trend: '+0.3', trendUp: true },
    { title: 'Total Projects', value: statistics.totalProjects, subtext: 'Across all departments', icon: DashboardIcon, color: '#9c27b0', trend: '+18', trendUp: true },
    { title: 'Active Rate', value: `${statistics.activeRate.toFixed(1)}%`, subtext: `${statistics.activeEmployees} out of ${statistics.totalEmployees}`, icon: DashboardIcon, color: '#00bcd4', trend: '+2%', trendUp: true },
    { title: 'Avg Age', value: `${statistics.avgAge.toFixed(0)} years`, subtext: 'Workforce demographics', icon: DashboardIcon, color: '#795548', trend: 'Stable', trendUp: true }
  ];

  const onGridReady = useCallback((params: GridReadyEvent) => {
    gridApi.current = params.api;
    params.api.sizeColumnsToFit();
    params.api.setGridOption('quickFilterText', quickFilterText);
  }, [quickFilterText]);

  const onSelectionChanged = useCallback(() => {
    if (gridApi.current) {
      const selected = gridApi.current.getSelectedRows() as Employee[];
      setSelectedRows(selected);
    }
  }, []);

  const onCellValueChanged = useCallback((event: any) => {
    setSnackbar({
      open: true,
      message: `Updated ${event.colDef.field} to ${event.newValue}`,
      severity: 'success'
    });
  }, []);

  const applyFilters = useCallback(() => {
    if (gridApi.current) {
      let filterModel: any = {};
      
      if (departmentFilter !== 'all') {
        filterModel.department = { type: 'equals', filter: departmentFilter };
      }
      if (locationFilter !== 'all') {
        filterModel.location = { type: 'equals', filter: locationFilter };
      }
      if (statusFilter !== 'all') {
        filterModel.isActive = { type: 'equals', filter: statusFilter === 'active' };
      }
      if (performanceFilter !== 'all') {
        if (performanceFilter === 'high') {
          filterModel.performanceRating = { type: 'greaterThan', filter: 4.0 };
        } else if (performanceFilter === 'medium') {
          filterModel.performanceRating = { type: 'inRange', filter: 3.0, filterTo: 4.0 };
        } else if (performanceFilter === 'low') {
          filterModel.performanceRating = { type: 'lessThan', filter: 3.0 };
        }
      }
      
      gridApi.current.setFilterModel(filterModel);
      setSnackbar({ open: true, message: 'Filters applied successfully!', severity: 'success' });
    }
  }, [departmentFilter, locationFilter, statusFilter, performanceFilter]);

  const resetAllFilters = useCallback(() => {
    if (gridApi.current) {
      gridApi.current.setFilterModel(null);
      gridApi.current.setGridOption('quickFilterText', '');
      setQuickFilterText('');
      setDepartmentFilter('all');
      setLocationFilter('all');
      setStatusFilter('all');
      setPerformanceFilter('all');
      setSnackbar({ open: true, message: 'All filters cleared!', severity: 'info' });
    }
  }, []);

  const exportData = useCallback(() => {
    if (gridApi.current) {
      gridApi.current.exportDataAsCsv({
        fileName: `employee_data_${new Date().toISOString().split('T')[0]}.csv`,
        processHeaderCallback: (params) => params.column.getColDef().headerName || params.column.getId()
      });
      setSnackbar({ open: true, message: 'Data exported successfully!', severity: 'success' });
    }
  }, []);

  const toggleFullscreen = useCallback(() => {
    const element = document.documentElement;
    if (!fullscreen) {
      element.requestFullscreen();
      setFullscreen(true);
    } else {
      document.exitFullscreen();
      setFullscreen(false);
    }
  }, [fullscreen]);

  const onQuickFilterChange = useCallback((value: string) => {
    setQuickFilterText(value);
    if (gridApi.current) {
      gridApi.current.setGridOption('quickFilterText', value);
    }
  }, []);

  const departments = useMemo(() => ['all', ...Array.from(new Set(rowData.map(emp => emp.department)))], [rowData]);
  const locations = useMemo(() => ['all', ...Array.from(new Set(rowData.map(emp => emp.location)))], [rowData]);

  const COLORS = ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#43e97b', '#fa709a'];

  return (
    <Box sx={{ p: 3, bgcolor: '#f5f7fa', minHeight: '100vh' }}>
      <Grow in={true} timeout={500}>
        <Paper elevation={0} sx={{ 
          p: 3, mb: 3, borderRadius: 4, 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white', position: 'relative', overflow: 'hidden'
        }}>
          <Box sx={{ position: 'absolute', top: -50, right: -50, opacity: 0.1 }}>
            <DashboardIcon sx={{ fontSize: 200 }} />
          </Box>
          <Box display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={2}>
            <Box>
              <Typography variant="h4" sx={{ fontWeight: 800, mb: 1, letterSpacing: '-0.5px' }}>
                Employee Analytics Dashboard
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.9 }}>
                Real-time workforce insights and performance metrics
              </Typography>
            </Box>
            <Box display="flex" gap={1}>
              <Tooltip title="Fullscreen">
                <IconButton onClick={toggleFullscreen} sx={{ color: 'white', bgcolor: 'rgba(255,255,255,0.1)' }}>
                  {fullscreen ? <FullscreenExit /> : <Fullscreen />}
                </IconButton>
              </Tooltip>
              <Tooltip title="Export CSV">
                <IconButton onClick={exportData} sx={{ color: 'white', bgcolor: 'rgba(255,255,255,0.1)' }}>
                  <Download />
                </IconButton>
              </Tooltip>
              <Tooltip title="Refresh Data">
                <IconButton onClick={() => window.location.reload()} sx={{ color: 'white', bgcolor: 'rgba(255,255,255,0.1)' }}>
                  <Refresh />
                </IconButton>
              </Tooltip>
              <Tooltip title="Settings">
                <IconButton onClick={() => setSettingsOpen(true)} sx={{ color: 'white', bgcolor: 'rgba(255,255,255,0.1)' }}>
                  <Settings />
                </IconButton>
              </Tooltip>
            </Box>
          </Box>
        </Paper>
      </Grow>

      <StatsCards stats={statsCards} />

      {showCharts && (
        <EnhancedCharts
          departmentData={statistics.departmentData}
          locationData={statistics.locationData}
          performanceDistribution={statistics.performanceDistribution}
          salaryRanges={statistics.salaryRanges}
          COLORS={COLORS}
        />
      )}

      <Paper sx={{ p: 3, borderRadius: 4 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={2} mb={2}>
          <Typography variant="h6" sx={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: 1 }}>
            <GridView /> Employee Directory
            {selectedRows.length > 0 && (
              <Chip label={`${selectedRows.length} selected`} size="small" color="primary" sx={{ ml: 1 }} />
            )}
          </Typography>
        </Box>

        <FiltersBar
          quickFilterText={quickFilterText}
          onQuickFilterChange={onQuickFilterChange}
          departmentFilter={departmentFilter}
          onDepartmentFilterChange={setDepartmentFilter}
          locationFilter={locationFilter}
          onLocationFilterChange={setLocationFilter}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          performanceFilter={performanceFilter}
          onPerformanceFilterChange={setPerformanceFilter}
          departments={departments}
          locations={locations}
          density={density}
          onDensityChange={setDensity}
          onApplyFilters={applyFilters}
          onResetFilters={resetAllFilters}
        />
        
        <div className="ag-theme-alpine" style={{ height: 600, width: '100%', borderRadius: 12, overflow: 'hidden' }}>
          <AgGridReact
            rowData={rowData}
            columnDefs={columnDefs}
            defaultColDef={defaultColDef}
            onGridReady={onGridReady}
            onCellValueChanged={onCellValueChanged}
            onSelectionChanged={onSelectionChanged}
            animateRows={true}
            enableCellTextSelection={true}
            rowSelection="multiple"
            pagination={true}
            paginationPageSize={20}
            rowGroupPanelShow="always"
            pivotPanelShow="always"
            enableRangeSelection={true}
            enableCharts={true}
            domLayout="normal"
            rowHeight={rowHeight}
            headerHeight={48}
            rowDragManaged={true}
            sideBar={{
              toolPanels: ['columns', 'filters'],
              defaultToolPanel: ''
            }}
            statusBar={{
              statusPanels: [
                { statusPanel: 'agTotalAndFilteredRowCountComponent' },
                { statusPanel: 'agSelectedRowCountComponent' },
                { statusPanel: 'agAggregationComponent' }
              ]
            }}
          />
        </div>
        
        <Box mt={2} display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={1}>
          <Typography variant="caption" color="textSecondary">
            <strong>Total Records:</strong> {rowData.length} employees | <strong>Active:</strong> {statistics.activeEmployees} | 
            <strong> Projects Completed:</strong> {statistics.totalProjects}
          </Typography>
          <Stack direction="row" spacing={1}>
            <Button size="small" variant="outlined" startIcon={<EditIcon />}>Bulk Edit</Button>
            <Button size="small" variant="outlined" startIcon={<PersonAdd />}>Add Employee</Button>
            <Button size="small" variant="outlined" startIcon={<FileCopy />}>Duplicate</Button>
            <Button size="small" variant="outlined" color="error" startIcon={<Delete />}>Delete</Button>
          </Stack>
        </Box>
      </Paper>
      
      <SettingsDrawer
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        density={density}
        onDensityChange={setDensity}
        showCharts={showCharts}
        onShowChartsChange={setShowCharts}
        animationSpeed={animationSpeed}
        onAnimationSpeedChange={() => {}}
      />
      
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert severity={snackbar.severity} sx={{ width: '100%', borderRadius: 2 }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default EmployeeDashboard;