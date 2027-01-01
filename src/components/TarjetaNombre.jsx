import { Box, Typography, Avatar, IconButton } from '@mui/material';
import { GitHub, LinkedIn, Email } from '@mui/icons-material';
import BloqueTarjeta from './BloqueTarjeta';
import datos from '../data/infoPersonal.json';
import { rutaImagen } from '../utils/rutaImagen';

function TarjetaNombre() {
  return (
    <BloqueTarjeta sx={{ height: '100%', textAlign: 'center' }}>
      <Avatar
        src={rutaImagen(datos.foto)}
        alt={datos.nombre}
        sx={{ width: 120, height: 120, mx: 'auto', mb: 2, border: '3px solid #42a5f5', borderRadius: '8px' }}
      />

      <Typography variant="h5" component="h2" sx={{ fontWeight: 700, color: 'primary.light', mb: 1 }}>
        {datos.nombre}
      </Typography>
      <Typography sx={{ fontWeight: 600 }}>{datos.rol}</Typography>
      <Typography sx={{ fontSize: '0.9rem', color: 'text.secondary', mb: 2 }}>{datos.ubicacion}</Typography>
      <Typography sx={{ fontSize: '0.95rem', lineHeight: 1.6, mb: 2 }}>{datos.descripcion}</Typography>

      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
        <IconButton href={datos.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" sx={{ color: 'primary.light' }}>
          <GitHub />
        </IconButton>
        <IconButton href={datos.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" sx={{ color: 'primary.light' }}>
          <LinkedIn />
        </IconButton>
        <IconButton href={`mailto:${datos.email}`} aria-label="Enviar correo" sx={{ color: 'primary.light' }}>
          <Email />
        </IconButton>
      </Box>
    </BloqueTarjeta>
  );
}

export default TarjetaNombre;
