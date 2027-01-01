import { Box, Chip, Typography } from '@mui/material';
import BloqueTarjeta from './BloqueTarjeta';
import ListaPuntos from './ListaPuntos';

function ItemExperiencia({ cargo, lugar, fechas, detalles }) {
  return (
    <BloqueTarjeta sx={{ mb: 3, textAlign: 'left' }}>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: 1 }}>
        <Typography variant="h6" component="h3" sx={{ fontWeight: 700, lineHeight: 1.3 }}>{cargo}</Typography>
        <Chip label={fechas} size="small" color="primary" sx={{ fontWeight: 600 }} />
      </Box>
      <Typography sx={{ color: 'text.secondary', mb: 1.5 }}>{lugar}</Typography>
      <ListaPuntos puntos={detalles} />
    </BloqueTarjeta>
  );
}

export default ItemExperiencia;
