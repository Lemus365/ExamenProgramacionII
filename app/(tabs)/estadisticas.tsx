import { StyleSheet } from 'react-native';

import { Text, View } from '@/components/Themed';
import { useStudents } from '@/context/StudentsContext';

export default function EstadisticasScreen() {
  const { students } = useStudents();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Estadísticas</Text>
      <View style={styles.separator} lightColor="#eee" darkColor="rgba(255,255,255,0.1)" />

      <View style={styles.card}>
        <Text style={styles.cardLabel}>Estudiantes registrados</Text>
        <Text style={styles.cardValue}>{students.length}</Text>
      </View>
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
  title: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  separator: {
    marginVertical: 24,
    height: 1,
    width: '80%',
  },
  card: {
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 12,
    paddingVertical: 24,
    paddingHorizontal: 40,
  },
  cardLabel: {
    fontSize: 16,
    opacity: 0.7,
    marginBottom: 8,
  },
  cardValue: {
    fontSize: 48,
    fontWeight: 'bold',
  },
});
