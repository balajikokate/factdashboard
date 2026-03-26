import React from 'react';
import { Grid, Card, CardContent, Box, Typography, Avatar, alpha } from '@mui/material';
import { TrendingUp, TrendingDown } from '@mui/icons-material';

interface StatsCard {
  title: string;
  value: string | number;
  subtext: string;
  icon: React.ElementType;
  color: string;
  trend?: string;
  trendUp?: boolean;
}

interface StatsCardsProps {
  stats: StatsCard[];
}

export const StatsCards: React.FC<StatsCardsProps> = ({ stats }) => {
  return (
    <Grid container spacing={3} sx={{ mb: 3 }}>
      {stats.map((card, index) => (
        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }} key={index}>
          <Card sx={{ 
            borderRadius: 4, 
            transition: 'all 0.3s ease-in-out',
            '&:hover': { 
              transform: 'translateY(-4px)',
              boxShadow: '0 12px 24px rgba(0,0,0,0.1)'
            },
            cursor: 'pointer'
          }}>
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="flex-start">
                <Box>
                  <Typography color="textSecondary" gutterBottom variant="caption" sx={{ fontWeight: 600, textTransform: 'uppercase' }}>
                    {card.title}
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: 700, mt: 1 }}>
                    {card.value}
                  </Typography>
                  <Typography variant="caption" color="textSecondary" sx={{ mt: 0.5, display: 'block' }}>
                    {card.subtext}
                  </Typography>
                </Box>
                <Avatar sx={{ bgcolor: alpha(card.color, 0.1), color: card.color, width: 48, height: 48 }}>
                  <card.icon />
                </Avatar>
              </Box>
              {card.trend && (
                <Box display="flex" alignItems="center" gap={0.5} mt={1}>
                  {card.trendUp ? <TrendingUp sx={{ fontSize: 14, color: '#4caf50' }} /> : <TrendingDown sx={{ fontSize: 14, color: '#f44336' }} />}
                  <Typography variant="caption" sx={{ color: card.trendUp ? '#4caf50' : '#f44336', fontWeight: 600 }}>
                    {card.trend}
                  </Typography>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};