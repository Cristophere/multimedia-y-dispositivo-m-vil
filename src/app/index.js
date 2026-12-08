import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AudioScreen from '../pantallas/audio';
import ImagenesScreen from '../pantallas/iamgenes';
import ProcesarScreen from '../pantallas/procesar';
import VideoScreen from '../pantallas/video';
import { colores } from '../ui';

const PESTANAS = [
  { id:'imagenes', titulo: 'Imágenes'},
  { id:'procesar', titulo: 'Procesar'},
  { id:'audio', titulo:'Audio'},
  { id:'video', titulo:'Vídeo'},
];

export default function Index() {
  const [pestana, setPestana] = useState('imagenes');
  const [imagen, setImagen] = useState(null);
  const [notas, setNotas] = useState([]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colores.fondo }}>
      <Text style={{ fontSize: 22, fontWeight: '800', padding: 12 }}>Estudio Multimedia</Text>
      <ScrollView key={pestana}>
        {pestana === 'imagenes' && <ImagenesScreen imagen={imagen} onImagen={setImagen} />}
        {pestana === 'procesar' && <ProcesarScreen imagen={imagen} />}
        {pestana === 'audio' && <AudioScreen notas={notas} setNotas={setNotas} />}
        {pestana === 'video' && <VideoScreen />}
      </ScrollView>

      <View style={{ flexDirection: 'row', borderTopWidth: 1, borderColor: colores.borde, backgroundColor: '#fff' }}>
        {PESTANAS.map((p) => (
          <Pressable key={p.id} onPress={() => setPestana(p.id)} style={{ flex: 1, padding: 14, alignItems: 'center' }}>
            <Text style={{ color: p.id === pestana ? colores.primario : colores.textoSuave, fontWeight: p.id === pestana ? '700' : '400' }}>
              {p.titulo}
            </Text>
          </Pressable>
    ))}
      </View>
    </SafeAreaView>
  );
}