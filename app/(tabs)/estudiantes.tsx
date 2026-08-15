import { useState } from 'react';
import { StyleSheet, Pressable, TextInput, FlatList } from 'react-native';

import { Text, View } from '@/components/Themed';
import { useStudents } from '@/context/StudentsContext';

export default function EstudiantesScreen() {
  const { students, addStudent } = useStudents();
  const [nuevoNombre, setNuevoNombre] = useState('');

  const handleAgregar = () => {
    addStudent(nuevoNombre);
    setNuevoNombre('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Estudiantes</Text>
      <View style={styles.separator} lightColor="#eee" darkColor="rgba(255,255,255,0.1)" />

      <FlatList
        style={styles.list}
        data={students}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <View style={styles.item}>
            <Text style={styles.itemText}>
              {index + 1}. {item.nombre}
            </Text>
          </View>
        )}
      />

      <View style={styles.formRow}>
        <TextInput
          style={styles.input}
          placeholder="Nombre del nuevo estudiante"
          value={nuevoNombre}
          onChangeText={setNuevoNombre}
        />
        <Pressable style={styles.button} onPress={handleAgregar}>
          <Text style={styles.buttonText}>Agregar</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  separator: {
    marginVertical: 16,
    height: 1,
    width: '100%',
  },
  list: {
    flex: 1,
  },
  item: {
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#ccc',
  },
  itemText: {
    fontSize: 16,
  },
  formRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 8,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  button: {
    backgroundColor: '#2f95dc',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
});
