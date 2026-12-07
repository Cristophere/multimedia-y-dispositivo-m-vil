import { File } from 'expo-file-system';

export function tamanoEnKB(uri) {
  const archivo = new File(uri);
  return archivo.exists ? Math.round(archivo.size / 1024) : null;
}