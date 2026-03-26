import React from 'react';
import { Box, Paper, Tab, Tabs, AppBar, Typography, Grid, Card, CardContent, LinearProgress, alpha } from '@mui/material';
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
  ResponsiveContainer,
  ComposedChart,
  Line,
  AreaChart,
  Area
} from 'recharts';
import { 
  BarChart as BarChartIcon, 
  PieChart as PieChartIcon, 
  Star, 
  AttachMoney, 
  Timeline as TimelineIcon,
  TrendingUp,
  TrendingDown
} from '@mui/icons-material';

interface EnhancedChartsProps {
  departmentData: any[];
  locationData: any[];
  performanceDistribution: any[];
  salaryRanges: any[];
  COLORS: string[];
}

export const EnhancedCharts: React.FC<EnhancedChartsProps> = ({
  departmentData,
  locationData,
  performanceDistribution,
  salaryRanges,
  COLORS
}) => {
  const [selectedTab, setSelectedTab] = React.useState(0);

  const trendData = departmentData.map(item => ({
    name: item.name,
    value: item.avgPerformance,
    trend: item.avgPerformance > 4 ? 'up' : item.avgPerformance > 3.5 ? 'stable' : 'down'
  }));

  const formatTooltip = (value: any, name: any, props: any) => {
    if (name === 'Avg Salary ($)' || name === 'avgSalary') {
      return [`$${value?.toLocaleString()}`, 'Avg Salary'];
    }
    if (name === 'Avg Performance' || name === 'avgPerformance') {
      return [`${value?.toFixed(1)}/5.0`, 'Avg Performance'];
    }
    if (name === 'count') {
      return [`${value} employees`, 'Count'];
    }
    if (name === 'salary') {
      return [`$${value * 10000}`, 'Salary'];
    }
    if (name === 'performance') {
      return [`${value?.toFixed(1)}/5.0`, 'Performance Rating'];
    }
    return [value, name];
  };

  return (
    <Paper sx={{ borderRadius: 4, mb: 3, overflow: 'hidden' }}>
      <AppBar position="static" color="default" elevation={0} sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs 
          value={selectedTab} 
          onChange={(e, v) => setSelectedTab(v)} 
          variant="scrollable" 
          scrollButtons="auto"
          sx={{
            '& .MuiTab-root': {
              textTransform: 'none',
              fontWeight: 600,
              minHeight: 48
            }
          }}
        >
          <Tab icon={<BarChartIcon />} label="Department Analysis" iconPosition="start" />
          <Tab icon={<PieChartIcon />} label="Location Distribution" iconPosition="start" />
          <Tab icon={<Star />} label="Performance Metrics" iconPosition="start" />
          <Tab icon={<AttachMoney />} label="Salary Analysis" iconPosition="start" />
          <Tab icon={<TimelineIcon />} label="Trends & Insights" iconPosition="start" />
        </Tabs>
      </AppBar>
      
      <Box sx={{ p: 3, bgcolor: 'white' }}>
        {selectedTab === 0 && (
          <ResponsiveContainer width="100%" height={400}>
            <ComposedChart data={departmentData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
              <YAxis yAxisId="left" label={{ value: 'Salary ($)', angle: -90, position: 'insideLeft' }} />
              <YAxis yAxisId="right" orientation="right" label={{ value: 'Performance Rating', angle: 90, position: 'insideRight' }} />
              <RechartsTooltip 
                contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', backgroundColor: 'white' }}
                formatter={formatTooltip}
              />
              <Legend />
              <Bar yAxisId="left" dataKey="avgSalary" name="Avg Salary ($)" fill="#667eea" radius={[8, 8, 0, 0]} />
              <Line yAxisId="right" dataKey="avgPerformance" name="Avg Performance" stroke="#ff9800" strokeWidth={3} dot={{ r: 6, fill: '#ff9800' }} />
            </ComposedChart>
          </ResponsiveContainer>
        )}
        
        {selectedTab === 1 && (
          <ResponsiveContainer width="100%" height={400}>
            <PieChart>
              <Pie
                data={locationData}
                cx="50%"
                cy="50%"
                labelLine={true}
                label={(entry: any) => `${entry.name}: ${entry.count} employees`}
                outerRadius={150}
                fill="#8884d8"
                dataKey="count"
                nameKey="name"
              >
                {locationData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <RechartsTooltip formatter={formatTooltip} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        )}
        
        {selectedTab === 2 && (
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={performanceDistribution} layout="vertical" margin={{ left: 100 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis type="category" dataKey="range" width={150} />
              <RechartsTooltip formatter={formatTooltip} />
              <Bar dataKey="count" fill="#ff9800" radius={[0, 8, 8, 0]}>
                {performanceDistribution.map((entry: any, index: number) => (
                  <Cell key={`cell-${index}`} fill={entry.color || '#ff9800'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
        
        {selectedTab === 3 && (
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={salaryRanges}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="range" angle={-25} textAnchor="end" height={80} />
              <YAxis label={{ value: 'Number of Employees', angle: -90, position: 'insideLeft' }} />
              <RechartsTooltip formatter={formatTooltip} />
              <Bar dataKey="count" fill="#43e97b" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
        
        {selectedTab === 4 && (
          <Box>
            <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
              Department Performance Trends
            </Typography>
            <Grid container spacing={2}>
              {trendData.map((item, index) => (
                <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
                  <Card variant="outlined" sx={{ borderRadius: 2 }}>
                    <CardContent>
                      <Box display="flex" justifyContent="space-between" alignItems="center">
                        <Typography variant="body2" color="textSecondary" sx={{ fontWeight: 600 }}>
                          {item.name}
                        </Typography>
                        {item.trend === 'up' && <TrendingUp sx={{ fontSize: 20, color: '#4caf50' }} />}
                        {item.trend === 'down' && <TrendingDown sx={{ fontSize: 20, color: '#f44336' }} />}
                        {item.trend === 'stable' && <TrendingUp sx={{ fontSize: 20, color: '#ff9800' }} />}
                      </Box>
                      <Typography variant="h4" sx={{ fontWeight: 700, my: 1 }}>
                        {item.value.toFixed(1)}
                        <Typography component="span" variant="body2" color="textSecondary">
                          /5.0
                        </Typography>
                      </Typography>
                      <LinearProgress 
                        variant="determinate" 
                        value={(item.value / 5) * 100} 
                        sx={{ 
                          height: 8, 
                          borderRadius: 4,
                          backgroundColor: alpha('#667eea', 0.1),
                          '& .MuiLinearProgress-bar': {
                            backgroundColor: item.value > 4 ? '#4caf50' : item.value > 3.5 ? '#ff9800' : '#f44336',
                            borderRadius: 4
                          }
                        }}
                      />
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
            
            <Box sx={{ mt: 4 }}>
              <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
                Salary vs Performance Correlation
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={departmentData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <RechartsTooltip formatter={formatTooltip} />
                  <Legend />
                  <Area yAxisId="left" type="monotone" dataKey="avgSalary" name="avgSalary" fill="#667eea" stroke="#667eea" fillOpacity={0.3} />
                  <Area yAxisId="right" type="monotone" dataKey="avgPerformance" name="avgPerformance" fill="#ff9800" stroke="#ff9800" fillOpacity={0.3} />
                </AreaChart>
              </ResponsiveContainer>
            </Box>
            
            <Box sx={{ mt: 4 }}>
              <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
                Key Insights
              </Typography>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Card sx={{ bgcolor: alpha('#667eea', 0.05), borderRadius: 2 }}>
                    <CardContent>
                      <Typography variant="body2" color="textSecondary" gutterBottom>
                        Highest Performing Department
                      </Typography>
                      <Typography variant="h6" sx={{ fontWeight: 700, color: '#667eea' }}>
                        {departmentData.reduce((max, dept) => dept.avgPerformance > max.avgPerformance ? dept : max, departmentData[0])?.name || 'N/A'}
                      </Typography>
                      <Typography variant="caption" color="textSecondary">
                        Performance Rating: {departmentData.reduce((max, dept) => dept.avgPerformance > max.avgPerformance ? dept : max, departmentData[0])?.avgPerformance.toFixed(1)}/5.0
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Card sx={{ bgcolor: alpha('#43e97b', 0.05), borderRadius: 2 }}>
                    <CardContent>
                      <Typography variant="body2" color="textSecondary" gutterBottom>
                        Highest Paying Department
                      </Typography>
                      <Typography variant="h6" sx={{ fontWeight: 700, color: '#43e97b' }}>
                        {departmentData.reduce((max, dept) => dept.avgSalary > max.avgSalary ? dept : max, departmentData[0])?.name || 'N/A'}
                      </Typography>
                      <Typography variant="caption" color="textSecondary">
                        Avg Salary: ${departmentData.reduce((max, dept) => dept.avgSalary > max.avgSalary ? dept : max, departmentData[0])?.avgSalary.toLocaleString()}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            </Box>
          </Box>
        )}
      </Box>
    </Paper>
  );
};