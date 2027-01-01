// Añade la ruta base de GitHub Pages a las imágenes de /public
export const rutaImagen = (ruta) => `${import.meta.env.BASE_URL}${ruta.replace(/^\//, '')}`;
