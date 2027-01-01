import { Typography } from '@mui/material';

function TituloSeccion({ children, component = 'h2', variant = 'h4', sx = {} }) {
  return (
    <Typography
      variant={variant}
      component={component}
      sx={{ mb: 3, fontWeight: 700, color: 'primary.light', textAlign: 'center', ...sx }}
    >
      {children}
    </Typography>
  );
}

export default TituloSeccion;
