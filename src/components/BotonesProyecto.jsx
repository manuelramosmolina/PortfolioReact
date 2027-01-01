import { Box, Button } from '@mui/material';
import { GitHub, OpenInNew } from '@mui/icons-material';

function BotonesProyecto({ enlace, enlaceWeb }) {
  return (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
      {enlaceWeb && (
        <Button variant="contained" size="small" startIcon={<OpenInNew />} href={enlaceWeb} target="_blank" rel="noopener noreferrer">
          Ver la web
        </Button>
      )}
      <Button variant="outlined" size="small" startIcon={<GitHub />} href={enlace} target="_blank" rel="noopener noreferrer" sx={{ color: 'primary.light' }}>
        Ver el código
      </Button>
    </Box>
  );
}

export default BotonesProyecto;
