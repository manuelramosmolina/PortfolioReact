import { School } from '@mui/icons-material';
import BloqueTarjeta from './BloqueTarjeta';
import BotonTarjeta from './BotonTarjeta';
import ListaPuntos from './ListaPuntos';
import TituloSeccion from './TituloSeccion';
import habilidades from '../data/habilidades.json';

function TarjetaHabilidades() {
  return (
    <BloqueTarjeta sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <TituloSeccion variant="h6" sx={{ mb: 2 }}>Qué aporto</TituloSeccion>
      <ListaPuntos puntos={habilidades} />
      <BotonTarjeta a="/experience" icono={School} texto="Experiencia" />
    </BloqueTarjeta>
  );
}

export default TarjetaHabilidades;
