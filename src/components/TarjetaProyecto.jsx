import { Box, Typography } from '@mui/material';
import BloqueTarjeta from './BloqueTarjeta';
import BotonesProyecto from './BotonesProyecto';
import Etiquetas from './Etiquetas';
import ListaPuntos from './ListaPuntos';
import { rutaImagen } from '../utils/rutaImagen';

function TarjetaProyecto({ proyecto }) {
  return (
    <BloqueTarjeta sx={{ p: 0, height: '100%', display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
      <Box
        component="img"
        src={rutaImagen(proyecto.imagen)}
        alt={`Captura de ${proyecto.titulo}`}
        loading="lazy"
        sx={{ width: '100%', height: 190, objectFit: 'cover', objectPosition: 'top', display: 'block' }}
      />
      <Box sx={{ p: 2.5, display: 'flex', flexDirection: 'column', gap: 1.5, flexGrow: 1 }}>
        <Typography variant="h6" component="h3" sx={{ fontWeight: 700 }}>{proyecto.titulo}</Typography>
        <Typography sx={{ fontSize: '0.95rem', lineHeight: 1.6 }}>{proyecto.descripcion}</Typography>
        <ListaPuntos puntos={proyecto.puntos} />
        <Box sx={{ mt: 'auto', display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          <Etiquetas etiquetas={proyecto.etiquetas} />
          <BotonesProyecto enlace={proyecto.enlace} enlaceWeb={proyecto.enlaceWeb} />
        </Box>
      </Box>
    </BloqueTarjeta>
  );
}

export default TarjetaProyecto;
