import { Box } from '@mui/material';

// Tarjeta con la línea azul superior que se eleva al pasar el ratón
function BloqueTarjeta({ children, sx = {} }) {
  return (
    <Box
      sx={{
        backgroundColor: (theme) =>
          theme.palette.mode === 'dark' ? '#1e1e1e' : '#ffffff',
        borderRadius: '8px',
        padding: '24px',
        position: 'relative',
        overflow: 'hidden',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
        },
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '4px',
          background: 'linear-gradient(90deg, #1976d2 0%, #42a5f5 100%)',
        },
        ...sx,
      }}
    >
      {children}
    </Box>
  );
}

export default BloqueTarjeta;
