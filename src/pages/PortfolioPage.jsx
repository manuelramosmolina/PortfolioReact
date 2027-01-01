import { Container } from '@mui/material';
import SeccionTresColumnas from '../components/SeccionTresColumnas';
import TarjetaProyecto from '../components/TarjetaProyecto';
import TituloSeccion from '../components/TituloSeccion';
import proyectos from '../data/proyectos.json';

function PaginaProyectos() {
  return (
    <Container maxWidth="lg" disableGutters>
      <TituloSeccion>Mis proyectos</TituloSeccion>
      <SeccionTresColumnas>
        {proyectos.map((proyecto) => (
          <TarjetaProyecto key={proyecto.id} proyecto={proyecto} />
        ))}
      </SeccionTresColumnas>
    </Container>
  );
}

export default PaginaProyectos;
