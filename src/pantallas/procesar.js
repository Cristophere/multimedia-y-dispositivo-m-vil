import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';
import { useState } from 'react';
import { Image, Text, View } from 'react-native';
import { AparecerConEscala } from '../animaciones';
import { tamanoEnKB } from '../archivo';
import { Boton, Mensaje, Tarjeta, estilosComunes } from '../ui';

export default function ProcesarScreen({ imagen }) {
  const [resultados, setResultados] = useState([]);
  const [error, setError] = useState(null);

  if (!imagen) {
    return (
      <View style={estilosComunes.pantalla}>
        <Text style={estilosComunes.textoSuave}>Primero elige una imagen en la pestaña Imágenes.</Text>
      </View>
    );
  }

  async function procesar(formato, recortar = false) {
    setError(null);
    try {
      const contexto = ImageManipulator.manipulate(imagen.uri);
      if (recortar) {
        const lado = Math.min(imagen.width, imagen.height);
        contexto.crop({
          originX: Math.floor((imagen.width - lado) / 2),
          originY: Math.floor((imagen.height - lado) / 2),
          width: lado,
          height: lado,
        });
      } else {
        contexto.resize({ width: 800 });
      }
      const renderizada = await contexto.renderAsync();
      const guardada = await renderizada.saveAsync({ format: formato, compress: 0.8 });
      const nuevo = { id: Date.now(), uri: guardada.uri, width: guardada.width, height: guardada.height, formato, kb: tamanoEnKB(guardada.uri) };
      setResultados((anteriores) => [nuevo, ...anteriores]);
    } catch (e) {
      setError(`No se ha podido procesar la imagen: ${e.message}`);
    }
  }

  return (
    <View style={estilosComunes.pantalla}>
      <Tarjeta titulo="Procesar imagen">
        <Text>Original: {imagen.width} × {imagen.height} px · {imagen.kb} KB</Text>
        <Text style={estilosComunes.textoSuave}>Redimensionar a 800 px y convertir a:</Text>
        <View style={estilosComunes.fila}>
          <Boton titulo="JPEG" onPress={() => procesar(SaveFormat.JPEG)} />
          <Boton titulo="PNG" onPress={() => procesar(SaveFormat.PNG)} />
          <Boton titulo="WebP" onPress={() => procesar(SaveFormat.WEBP)} />
        </View>
        <Boton titulo="Recortar cuadrado" onPress={() => procesar(SaveFormat.PNG, true)} />
        {error && <Mensaje texto={error} />}
      </Tarjeta>

      {resultados.length > 0 && (
        <Tarjeta titulo="Resultados">
          <AparecerConEscala clave={resultados[0].id}>
            <Image source={{ uri: resultados[0].uri }} style={{ width: '100%', height: 220 }} resizeMode="contain" />
          </AparecerConEscala>
          {resultados.map((r) => (
            <Text key={r.id}>
              {r.formato.toUpperCase()} · {r.width} × {r.height} px · {r.kb} KB
            </Text>
          ))}
        </Tarjeta>
      )}
    </View>
  );
}
