import { Box, Chip } from '@mui/material';

function Etiquetas({ etiquetas }) {
  return (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
      {etiquetas.map((etiqueta) => (
        <Chip key={etiqueta} label={etiqueta} size="small" color="primary" sx={{ fontWeight: 600 }} />
      ))}
    </Box>
  );
}

export default Etiquetas;
