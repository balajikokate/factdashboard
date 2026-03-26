import React from 'react';
import {
  Drawer,
  Box,
  Typography,
  Divider,
  ToggleButtonGroup,
  ToggleButton,
  FormControlLabel,
  Switch,
  Slider,
  Button
} from '@mui/material';

interface SettingsDrawerProps {
  open: boolean;
  onClose: () => void;
  density: 'compact' | 'normal' | 'comfortable';
  onDensityChange: (value: 'compact' | 'normal' | 'comfortable') => void;
  showCharts: boolean;
  onShowChartsChange: (value: boolean) => void;
  animationSpeed: number;
  onAnimationSpeedChange: (value: number) => void;
}

export const SettingsDrawer: React.FC<SettingsDrawerProps> = ({
  open,
  onClose,
  density,
  onDensityChange,
  showCharts,
  onShowChartsChange,
  animationSpeed,
  onAnimationSpeedChange
}) => {
  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box sx={{ width: 320, p: 3 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>Display Settings</Typography>
        <Divider sx={{ mb: 2 }} />
        
        <Typography variant="subtitle2" gutterBottom>Row Density</Typography>
        <ToggleButtonGroup value={density} exclusive onChange={(e, val) => val && onDensityChange(val as any)} sx={{ mb: 2, width: '100%' }}>
          <ToggleButton value="compact" sx={{ flex: 1 }}>Compact</ToggleButton>
          <ToggleButton value="normal" sx={{ flex: 1 }}>Normal</ToggleButton>
          <ToggleButton value="comfortable" sx={{ flex: 1 }}>Comfortable</ToggleButton>
        </ToggleButtonGroup>
        
        <FormControlLabel
          control={<Switch checked={showCharts} onChange={(e) => onShowChartsChange(e.target.checked)} />}
          label="Show Analytics Charts"
          sx={{ mb: 2 }}
        />
        
        <Typography variant="subtitle2" gutterBottom>Animation Speed (ms)</Typography>
        <Slider
          value={animationSpeed}
          onChange={(e, val) => onAnimationSpeedChange(val as number)}
          min={0}
          max={1000}
          step={100}
          valueLabelDisplay="auto"
          sx={{ mb: 2 }}
        />
        
        <Button variant="contained" fullWidth onClick={onClose}>
          Apply Settings
        </Button>
      </Box>
    </Drawer>
  );
};