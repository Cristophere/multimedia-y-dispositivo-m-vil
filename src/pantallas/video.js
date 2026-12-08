import { useEvent, useEventListener } from 'expo';
import { VideoView, useVideoPlayer } from 'expo-video';
import { useState } from 'react';
import { Text, View } from 'react-native';

import { Boton, Mensaje, Opciones, Tarjeta, estilosComunes } from '../ui';

const FUENTES = {
  local: require('../../assets/video/local.mp4'),
  remoto: { uri: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/360/Big_Buck_Bunny_360_10s_1MB.mp4' },
  hls: { uri: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', contentType: 'hls' },
  rota: { uri: 'https://example.com/no-existe/video.mp4' },
};
const OPCIONES_FUENTE = [
  { valor: 'local', etiqueta: 'Local' },
  { valor: 'remoto', etiqueta: 'Remoto' },
  { valor: 'hls', etiqueta: 'HLS' },
  { valor: 'rota', etiqueta: 'URL rota' },
];

export default function VideoScreen() {
  const [fuente, setFuente] = useState('local');
  const [tiempo, setTiempo] = useState(0);

  const player = useVideoPlayer(FUENTES.local, (p) => {
    p.timeUpdateEventInterval = 0.5;
  });

  const { isPlaying } = useEvent(player, 'playingChange', { isPlaying: player.playing });
  const { status, error } = useEvent(player, 'statusChange', { status: player.status });
  useEventListener(player, 'timeUpdate', (e) => setTiempo(e.currentTime));

  async function cambiarFuente(nueva) {
    setFuente(nueva);
    setTiempo(0);
    try {
      await player.replaceAsync(FUENTES[nueva]);
    } catch (e) {
      console.log('Error al cargar el vídeo:', e.message);
    }
  }

  function reproducirOPausar() {
    if (player.playing) player.pause();
    else player.play();
  }

  const listo = status === 'readyToPlay';
  let textoEstado = isPlaying ? 'Reproduciendo' : 'En pausa';
  if (status === 'loading') textoEstado = 'Cargando…';
  if (status === 'error') textoEstado = 'Error';

  return (
    <View style={estilosComunes.pantalla}>
      <Tarjeta titulo="Fuente">
        <Opciones opciones={OPCIONES_FUENTE} valor={fuente} onCambio={cambiarFuente} />
      </Tarjeta>

      <VideoView player={player} nativeControls={false} style={{ width: '100%', aspectRatio: 16 / 9, backgroundColor: 'black' }} />

      {status === 'error' && (
        <Mensaje
          texto={`No se puede reproducir el vídeo (recurso inexistente, sin conexión o formato no compatible). ${error?.message ?? ''}`}
          onReintentar={() => cambiarFuente(fuente)}
        />
      )}

      <Tarjeta titulo="Controles">
        <Text>
          Estado: {textoEstado} · {tiempo.toFixed(0)} / {player.duration.toFixed(0)} s
        </Text>
        <View style={estilosComunes.fila}>
          <Boton titulo="−10 s" onPress={() => player.seekBy(-10)} desactivado={!listo} />
          <Boton titulo={isPlaying ? 'Pausa' : 'Reproducir'} onPress={reproducirOPausar} desactivado={!listo} />
          <Boton titulo="+10 s" onPress={() => player.seekBy(10)} desactivado={!listo} />
        </View>
      </Tarjeta>
    </View>
  );
}
