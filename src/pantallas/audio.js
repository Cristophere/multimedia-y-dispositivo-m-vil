import {
  RecordingPresets, requestRecordingPermissionsAsync, setAudioModeAsync, useAudioPlayer,
  useAudioPlayerStatus, useAudioRecorder, useAudioRecorderState
} from 'expo-audio';
import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { PuntoLatido } from '../animaciones';
import { Boton, Mensaje, Tarjeta, estilosComunes } from '../ui';

export default function AudioScreen({ notas, setNotas }) {
  const grabadora = useAudioRecorder(RecordingPresets.HIGH_QUALITY);
  const estadoGrabadora = useAudioRecorderState(grabadora);
  const reproductor = useAudioPlayer(null);
  const estadoReproductor = useAudioPlayerStatus(reproductor);
  const [permiso, setPermiso] = useState(false);
  const [notaActual, setNotaActual] = useState(null);
  const [error, setError] = useState(null);

  async function pedirPermiso() {
    setError(null);
    const respuesta = await requestRecordingPermissionsAsync();
    setPermiso(respuesta.granted);
    if (!respuesta.granted) setError('Sin permiso de micrófono no se puede grabar.');
  }

  useEffect(() => {
    pedirPermiso();
  }, []);

  async function grabar() {
    if (estadoGrabadora.isRecording) return;
    setError(null);
    try {
      reproductor.pause();
      await setAudioModeAsync({ playsInSilentMode: true, allowsRecording: true });
      await grabadora.prepareToRecordAsync();
      grabadora.record();
    } catch (e) {
      setError(`No se puede grabar: ${e.message}`);
    }
  }

  async function detener() {
    try {
      const duracion = estadoGrabadora.durationMillis / 1000;
      await grabadora.stop();
      await setAudioModeAsync({ playsInSilentMode: true, allowsRecording: false });
      if (!grabadora.uri) throw new Error('No se ha generado el archivo.');
      setNotas((anteriores) => [...anteriores, { id: Date.now(), uri: grabadora.uri, duracion }]);
    } catch (e) {
      setError(`No se ha podido guardar la nota: ${e.message}`);
    }
  }

  function reproducir(nota) {
    setError(null);
    try {
      if (notaActual === nota.id) {
        if (estadoReproductor.playing) return reproductor.pause();
        if (estadoReproductor.didJustFinish) reproductor.seekTo(0);
        return reproductor.play();
      }
      reproductor.replace({ uri: nota.uri });
      setNotaActual(nota.id);
      reproductor.play();
    } catch (e) {
      setError(`No se puede reproducir: ${e.message}`);
    }
  }

  let estadoReproduccion = 'Detenido';
  if (notaActual) {
    if (estadoReproductor.playing) estadoReproduccion = 'Reproduciendo';
    else if (estadoReproductor.didJustFinish) estadoReproduccion = 'Finalizado';
    else estadoReproduccion = 'En pausa';
  }

  return (
    <View style={estilosComunes.pantalla}>
      <Tarjeta titulo="Grabar nota de voz">
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <PuntoLatido activo={estadoGrabadora.isRecording} />
          <Text>
            Estado: {estadoGrabadora.isRecording ? 'Grabando' : 'Preparado'} · {(estadoGrabadora.durationMillis / 1000).toFixed(0)} s
          </Text>
        </View>
        <View style={estilosComunes.fila}>
          <Boton titulo="Grabar" onPress={grabar} desactivado={!permiso || estadoGrabadora.isRecording} />
          <Boton titulo="Detener" onPress={detener} desactivado={!estadoGrabadora.isRecording} />
        </View>
        {error && <Mensaje texto={error} onReintentar={permiso ? undefined : pedirPermiso} />}
      </Tarjeta>

      <Tarjeta titulo={`Notas (${notas.length})`}>
        <Text>
          Reproducción: {estadoReproduccion}
          {notaActual ? ` · ${estadoReproductor.currentTime.toFixed(1)} / ${(estadoReproductor.duration || 0).toFixed(1)} s` : ''}
        </Text>
        {notas.length === 0 && <Text style={estilosComunes.textoSuave}>Todavía no hay notas.</Text>}
        {notas.map((nota, i) => (
          <View key={nota.id} style={estilosComunes.fila}>
            <Text style={{ flex: 1, alignSelf: 'center' }}>
             Nota {i + 1} · {nota.duracion.toFixed(1)} s
            </Text>
            <Boton
              titulo={notaActual === nota.id && estadoReproductor.playing ? 'Pausa' : 'Reproducir'}
              onPress={() => reproducir(nota)}
              desactivado={estadoGrabadora.isRecording}
            />
          </View>
        ))}
      </Tarjeta>
    </View>
  );
}