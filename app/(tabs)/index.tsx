import { useState } from 'react';
import { StyleSheet, Pressable } from 'react-native';

import { Text, View } from '@/components/Themed';

const APP_NAME = 'ExamenProgramacionII';

export default function InicioScreen() {
  const [contador, setContador] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.appName}>{APP_NAME}</Text>
      <View style={styles.separator} lightColor="#eee" darkColor="rgba(255,255,255,0.1)" />

      <Text style={styles.label}>Contador</Text>
      <Text style={styles.counter}>{contador}</Text>

      <Pressable style={styles.button} onPress={() => setContador((prev) => prev + 1)}>
        <Text style={styles.buttonText}>Incrementar</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  appName: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  separator: {
    marginVertical: 24,
    height: 1,
    width: '80%',
  },
  label: {
    fontSize: 16,
    opacity: 0.7,
  },
  counter: {
    fontSize: 56,
    fontWeight: 'bold',
    marginVertical: 16,
  },
  button: {
    backgroundColor: '#2f95dc',
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
    marginTop: 12,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
