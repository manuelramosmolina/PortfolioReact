import { Box, Typography } from '@mui/material';
import { Code } from '@mui/icons-material';
import BloqueTarjeta from './BloqueTarjeta';
import BotonTarjeta from './BotonTarjeta';
import TituloSeccion from './TituloSeccion';
import tecnologias from '../data/tecnologias.json';

function TarjetaTecnologias() {
  return (
    <BloqueTarjeta sx={{ height: '100%', display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
      <TituloSeccion variant="h6" sx={{ mb: 2 }}>Tecnologías</TituloSeccion>

      {Object.entries(tecnologias).map(([categoria, items]) => (
        <Box key={categoria} sx={{ mb: 1.5 }}>
          <Typography sx={{ fontWeight: 600, color: 'primary.light' }}>{categoria}</Typography>
          <Typography sx={{ fontSize: '0.95rem', lineHeight: 1.4 }}>{items.join(', ')}</Typography>
        </Box>
      ))}

      <BotonTarjeta a="/portfolio" icono={Code} texto="Proyectos" />
    </BloqueTarjeta>
  );
}

export default TarjetaTecnologias;
