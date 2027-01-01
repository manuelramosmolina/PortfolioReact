import { Box, Container, Typography, Link, Stack } from '@mui/material';
import { GitHub, LinkedIn, Email } from '@mui/icons-material';
import datos from '../data/infoPersonal.json';

function PiePagina() {
  return (
    <Box
      component="footer"
      sx={{
        py: 3,
        px: 2,
        mt: 'auto',
        borderTop: 1,
        borderColor: 'divider',
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          justifyContent="space-between"
          alignItems="center"
        >
          <Typography variant="body2" color="text.secondary">
            © {new Date().getFullYear()} {datos.nombre}
          </Typography>
          <Stack direction="row" spacing={2}>
            <Link href={datos.github} aria-label="GitHub" target="_blank" rel="noopener" color="inherit">
              <GitHub />
            </Link>
            <Link href={datos.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener" color="inherit">
              <LinkedIn />
            </Link>
            <Link href={`mailto:${datos.email}`} aria-label="Enviar correo" color="inherit">
              <Email />
            </Link>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}

export default PiePagina;
