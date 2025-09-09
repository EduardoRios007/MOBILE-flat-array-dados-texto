import React from 'react';
import { StyleSheet, Text, View, FlatList, Image } from 'react-native';

// ✅ Array de dados local
const animais = [
  {
    id: '1',
    nome: 'Cachorro',
    descricao: 'O melhor amigo do homem.',
    imagem: 'https://images.unsplash.com/photo-1601758003122-58e8e1be97e2?auto=format&fit=crop&w=400&q=60'
  },
  {
    id: '2',
    nome: 'Gato',
    descricao: 'Independente e carinhoso.',
    imagem: 'https://images.unsplash.com/photo-1601441901547-28cc14f67456?auto=format&fit=crop&w=400&q=60'
  },
  {
    id: '3',
    nome: 'Papagaio',
    descricao: 'Fala e adora companhia.',
    imagem: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=400&q=60'
  }
];

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Lista de Animais</Text>

      <FlatList
        data={animais}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.imagem }} style={styles.imagem} />
            <Text style={styles.nome}>{item.nome}</Text>
            <Text style={styles.descricao}>{item.descricao}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eef2f3',
    paddingTop: 50,
    paddingHorizontal: 10,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    marginBottom: 15,
    padding: 10,
    alignItems: 'center',
    elevation: 2, // sombra no Android
    shadowColor: '#000', // sombra no iOS
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 }
  },
  imagem: {
    width: 300,
    height: 200,
    borderRadius: 10,
  },
  nome: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 10,
  },
  descricao: {
    fontSize: 16,
    color: '#555',
    marginTop: 5,
    textAlign: 'center',
  }
});
