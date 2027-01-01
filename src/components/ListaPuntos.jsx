import { Box, Typography } from '@mui/material';

function ListaPuntos({ puntos }) {
  return (
    <Box component="ul" sx={{ pl: 2.5, m: 0, textAlign: 'left', '& li::marker': { color: 'primary.light' } }}>
      {puntos.map((punto) => (
        <Typography key={punto} component="li" sx={{ fontSize: '0.95rem', lineHeight: 1.6, mb: 0.5 }}>
          {punto}
        </Typography>
      ))}
    </Box>
  );
}

export default ListaPuntos;
