import { Pressable, StyleSheet, Text, View } from 'react-native';

export const colores = {
  fondo: '#F4F6FB',
  primario: '#2F5BEA',
  texto: '#1B2033',
  textoSuave: '#5B6275',
  borde: '#DDE2EE',
  error: '#C62828',
  errorClaro: '#FDECEC',
};

export function Boton({ titulo, onPress, desactivado = false }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={desactivado}
      style={[estilos.boton, desactivado && { opacity: 0.4 }]}
    >
      <Text style={estilos.textoBoton}>{titulo}</Text>
    </Pressable>
  );
}

export function Tarjeta({ titulo, children }) {
  return (
    <View style={estilos.tarjeta}>
      <Text style={estilos.titulo}>{titulo}</Text>
      {children}
    </View>
  );
}

export function Mensaje({ texto, onReintentar, textoBoton = 'Reintentar' }) {
  return (
    <View style={estilos.mensaje}>
      <Text style={{ color: colores.error }}>{texto}</Text>
      {onReintentar && <Boton titulo={textoBoton} onPress={onReintentar} />}
    </View>
  );
}

export function Opciones({ opciones, valor, onCambio }) {
  return (
    <View style={estilos.fila}>
      {opciones.map((opcion) => (
        <Pressable
          key={String(opcion.valor)}
          onPress={() => onCambio(opcion.valor)}
          style={[estilos.opcion, opcion.valor === valor && estilos.opcionActiva]}
        >
          <Text style={{ color: opcion.valor === valor ? '#fff' : colores.primario }}>{opcion.etiqueta}</Text>
        </Pressable>
      ))}
    </View>
  );
}
export const estilosComunes = StyleSheet.create({
  pantalla: { padding: 12, gap: 12 },
  fila: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  textoSuave: { color: colores.textoSuave },
});
const estilos = StyleSheet.create({
  boton: { backgroundColor: colores.primario, padding: 12, borderRadius: 10, alignItems: 'center', flexGrow: 1 },
  textoBoton: { color: '#fff', fontWeight: '600' },
  tarjeta: { backgroundColor: '#fff', borderRadius: 14, padding: 12, gap: 10, borderWidth: 1, borderColor: colores.borde },
  titulo: { fontSize: 17, fontWeight: '700', color: colores.texto },
  mensaje: { backgroundColor: colores.errorClaro, borderRadius: 10, padding: 10, gap: 8 },
  fila: { flexDirection: 'row', gap: 6, flexWrap: 'wrap' },
  opcion: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: 20, borderWidth: 1, borderColor: colores.primario },
  opcionActiva: { backgroundColor: colores.primario },
});