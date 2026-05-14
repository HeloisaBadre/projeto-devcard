import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function Sucesso() {
  return (
    <View style={styles.container}>
      <View style={styles.conteudo}>
        <View style={styles.circuloExterno}>
          <View style={styles.circuloInterno}>
            <Text style={styles.check}>✓</Text>
          </View>
        </View>

        <Text style={styles.titulo}>Cartão criado{'\n'}com sucesso!</Text>

        <Text style={styles.texto}>
          Seu cartão de visita digital está pronto!
        </Text>
      </View>

      <View style={styles.rodape}>
        <Pressable style={styles.botaoPrincipal} onPress={() => router.replace('/')}>
          <Text style={styles.textoBotaoPrincipal}>Criar outro cartão</Text>
        </Pressable>

        <Pressable onPress={() => router.replace('/')}>
          <Text style={styles.link}>Voltar ao início</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8fb',
    padding: 28,
  },
  conteudo: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circuloExterno: {
    width: 130,
    height: 130,
    borderRadius: 80,
    backgroundColor: '#dff7ef',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 34,
  },
  circuloInterno: {
    width: 94,
    height: 94,
    borderRadius: 60,
    backgroundColor: '#10b981',
    alignItems: 'center',
    justifyContent: 'center',
  },
  check: {
    color: '#ffffff',
    fontSize: 58,
    fontWeight: '700',
    marginTop: -4,
  },
  titulo: {
    color: '#202033',
    fontSize: 25,
    fontWeight: '800',
    textAlign: 'center',
    lineHeight: 32,
  },
  texto: {
    marginTop: 22,
    color: '#7d7d8a',
    textAlign: 'center',
    lineHeight: 22,
  },
  rodape: {
    gap: 20,
    paddingBottom: 18,
  },
  botaoPrincipal: {
    height: 54,
    backgroundColor: '#6c63ff',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textoBotaoPrincipal: {
    color: '#ffffff',
    fontWeight: '800',
    fontSize: 16,
  },
  link: {
    color: '#6c63ff',
    textAlign: 'center',
    fontWeight: '700',
  },
});