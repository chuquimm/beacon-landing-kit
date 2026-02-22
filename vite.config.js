import { defineConfig, loadEnv } from 'vite';
import { resolve } from 'path';

export default defineConfig(({ mode }) => {
  // Cargar variables de entorno según el modo actual (development/production)
  // El tercer argumento '' permite cargar todas las variables, no solo las que empiezan por VITE_
  const env = loadEnv(mode, process.cwd(), '');

  return {
    server: {
      // Puerto configurable desde .env (Default: 5173 si no existe)
      port: parseInt(env.VITE_PORT) || 5173,
      
      // Abrir navegador automáticamente (Default: false si no se especifica)
      open: env.VITE_OPEN_BROWSER === 'true',
      
      // Host: Por seguridad, false por defecto (solo localhost).
      // Para exponer en red local, usa: `pnpm dev --host`
      host: false,
    },
    
    build: {
      // Carpeta de salida estándar para producción
      outDir: 'dist',
      
      // Limpiar carpeta de salida antes de construir
      emptyOutDir: true,
      
      // Generar sourcemaps para debug en producción (opcional, false por defecto)
      sourcemap: false,
    },

    resolve: {
      alias: {
        // Alias útiles para importaciones limpias
        '@': resolve(__dirname, './src'),
        '@components': resolve(__dirname, './src/components'),
        '@styles': resolve(__dirname, './src/styles'),
      },
    },
  };
});
