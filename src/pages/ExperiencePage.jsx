import { Container } from '@mui/material';
import ItemExperiencia from '../components/ItemExperiencia';
import TituloSeccion from '../components/TituloSeccion';
import datosExperiencia from '../data/experiencia.json';

const laboral = datosExperiencia.filter((item) => item.tipo === 'laboral');
const formacion = datosExperiencia.filter((item) => item.tipo === 'formacion');

function PaginaExperiencia() {
  return (
    <Container maxWidth="md" disableGutters>
      <TituloSeccion>Experiencia</TituloSeccion>
      {laboral.map((item) => (
        <ItemExperiencia key={item.id} {...item} />
      ))}

      <TituloSeccion sx={{ mt: 6 }}>Formación</TituloSeccion>
      {formacion.map((item) => (
        <ItemExperiencia key={item.id} {...item} />
      ))}
    </Container>
  );
}

export default PaginaExperiencia;
