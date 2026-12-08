import { useEffect, useRef } from 'react';
import { Animated, Easing } from 'react-native';
import { colores } from './ui';

export function AparecerConEscala({ clave, children }) {
  const progreso = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    progreso.setValue(0);
    const animacion = Animated.timing(progreso, {
      toValue: 1,
      duration: 300,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    });
    animacion.start(({ finished }) => console.log(`Animación aparecer: ${finished ? 'finalizada' : 'interrumpida'}`));
    return () => animacion.stop();
  }, [clave, progreso]);

  const escala = progreso.interpolate({ inputRange: [0, 1], outputRange: [0.8, 1] });

  return <Animated.View style={{ opacity: progreso, transform: [{ scale: escala }] }}>{children}</Animated.View>;
}

export function PuntoLatido({ activo }) {
  const escala = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (!activo) return;
    const bucle = Animated.loop(
      Animated.sequence([
        Animated.timing(escala, { toValue: 1.4, duration: 400, useNativeDriver: true }),
        Animated.timing(escala, { toValue: 1, duration: 400, useNativeDriver: true }),
      ])
    );
    bucle.start(({ finished }) => console.log(`Animación latido: ${finished ? 'finalizada' : 'detenida'}`));
    return () => {
      bucle.stop();
      escala.setValue(1);
    };
  }, [activo, escala]);

  return (
    <Animated.View
      style={{
        width: 14,
        height: 14,
        borderRadius: 7,
        backgroundColor: activo ? colores.error : colores.borde,
        transform: [{ scale: escala }],
      }}
    />
  );
}
