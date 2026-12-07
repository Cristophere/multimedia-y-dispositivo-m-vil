import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import { Image, Linking, Text, View } from 'react-native';
import { Boton, Mensaje, Tarjeta, estilosComunes } from '../ui';
import { tamanoEnKB } from '../archivo';

export default function ImagenesScreen({ imagen, onImagen }) {
  const [error, setError] = useState(null);

  function permisoDenegado(permiso, recurso, reintentar) {
    if (permiso.canAskAgain) {
      setError({ texto: `Sin permiso de ${recurso} no se puede continuar.`, accion: reintentar });
    } else {
      setError({
        texto: `Has denegado el permiso de ${recurso}. Actívalo en Ajustes.`,
        accion: () => Linking.openSettings(),
        textoBoton: 'Abrir Ajustes',
      });
    }
  }
  function guardarResultado(resultado, origen) {
    if (resultado.canceled) return;
    const asset = resultado.assets[0];
    onImagen({
      uri: asset.uri,
      width: asset.width,
      height: asset.height,
      mimeType: asset.mimeType ?? 'desconocido',
      kb: asset.fileSize ? Math.round(asset.fileSize / 1024) : tamanoEnKB(asset.uri),
      origen,
    });
  }

  async function elegirDeGaleria() {
    setError(null);
    try {
      const permiso = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permiso.granted) return permisoDenegado(permiso, 'galería', elegirDeGaleria);
      const resultado = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 1 });
      guardarResultado(resultado, 'galería');
    } catch (e) {
      setError({ texto: `No se ha podido abrir la galería: ${e.message}`, accion: elegirDeGaleria });
    }
  }

  async function hacerFoto() {
    setError(null);
    try {
      const permiso = await ImagePicker.requestCameraPermissionsAsync();
      if (!permiso.granted) return permisoDenegado(permiso, 'cámara', hacerFoto);
      const resultado = await ImagePicker.launchCameraAsync({ mediaTypes: ['images'], quality: 0.8 });
      guardarResultado(resultado, 'cámara');
    } catch (e) {
      setError({ texto: `No se ha podido usar la cámara: ${e.message}`, accion: hacerFoto });
    }
  }

  return (
    <View style={estilosComunes.pantalla}>
      <Tarjeta titulo="Obtener una imagen">
        <View style={estilosComunes.fila}>
          <Boton titulo="Galería" onPress={elegirDeGaleria} />
          <Boton titulo="Cámara" onPress={hacerFoto} />
        </View>
        {error && <Mensaje texto={error.texto} onReintentar={error.accion} textoBoton={error.textoBoton} />}
        {!imagen && <Text style={estilosComunes.textoSuave}>Ninguna imagen seleccionada.</Text>}
      </Tarjeta>

      {imagen && (
        <Tarjeta titulo="Ficha de la imagen">
          <Image source={{ uri: imagen.uri }} style={{ width: '100%', height: 220 }} resizeMode="contain" />
          <Text>Resolución: {imagen.width} × {imagen.height} px</Text>
          <Text>Tipo: {imagen.mimeType}</Text>
          <Text>Tamaño: {imagen.kb} KB</Text>
          <Text>Origen: {imagen.origen}</Text>
        </Tarjeta>
      )}
    </View>
  );
}