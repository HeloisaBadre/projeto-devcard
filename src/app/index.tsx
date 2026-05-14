import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function Inicio() {
  return (
    <View style={styles.container}>
      <View style={styles.conteudo}>
        <View style={styles.icone}>
          <View style={styles.bolinha} />
          <View style={styles.linhaGrande} />
          <View style={styles.linhaPequena} />
        </View>

        <Text style={styles.titulo}>DevCard</Text>

        <Text style={styles.subtitulo}>
          cartão de visita digital{'\n'}de dev mobile
        </Text>
      </View>

      <View style={styles.rodape}>
        <Pressable style={styles.botao} onPress={() => router.push('/cadastro')}>
          <Text style={styles.textoBotao}>Criar cartão</Text>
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
  icone: {
    width: 62,
    height: 42,
    backgroundColor: '#6c63ff',
    borderRadius: 8,
    marginBottom: 16,
    padding: 9,
  },
  bolinha: {
    width: 13,
    height: 13,
    borderRadius: 8,
    backgroundColor: '#ffffff',
    position: 'absolute',
    left: 10,
    top: 14,
  },
  linhaGrande: {
    height: 4,
    width: 28,
    borderRadius: 4,
    backgroundColor: '#d8d4ff',
    marginLeft: 23,
    marginTop: 7,
  },
  linhaPequena: {
    height: 4,
    width: 22,
    borderRadius: 4,
    backgroundColor: '#d8d4ff',
    marginLeft: 23,
    marginTop: 7,
  },
  titulo: {
    fontSize: 42,
    fontWeight: '800',
    color: '#6c63ff',
  },
  subtitulo: {
    color: '#8c8c98',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 22,
    fontSize: 15,
  },
  rodape: {
    gap: 18,
    paddingBottom: 18,
  },
  botao: {
    backgroundColor: '#6c63ff',
    height: 56,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textoBotao: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 16,
  },
  aula: {
    textAlign: 'center',
    color: '#b0b0bb',
    fontSize: 12,
  },
});