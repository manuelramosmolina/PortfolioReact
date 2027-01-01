import { Box, IconButton, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

// Botón con icono al pie de una tarjeta, que lleva a otra página
function BotonTarjeta({ a, icono: Icono, texto }) {
  return (
    <Box sx={{ mt: 'auto', pt: 3, textAlign: 'center' }}>
      <IconButton component={RouterLink} to={a} size="large" aria-label={texto}>
        <Icono sx={{ fontSize: '2rem', color: 'primary.light' }} />
      </IconButton>
      <Typography sx={{ fontSize: '0.9rem' }}>{texto}</Typography>
    </Box>
  );
}

export default BotonTarjeta;
