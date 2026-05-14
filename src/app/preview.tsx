import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type ParametrosCartao = {
  nome?: string;
  cargo?: string;
  empresa?: string;
  anos?: string;
  tecnologia?: string;
  cor?: string;
};

export default function Preview() {
  const params = useLocalSearchParams<ParametrosCartao>();

  const temDados =
    typeof params.nome === 'string' &&
    typeof params.cargo === 'string' &&
    typeof params.anos === 'string' &&
    typeof params.tecnologia === 'string' &&
    typeof params.cor === 'string';

  if (!temDados) {
    return (
      <View style={styles.container}>
        <View style={styles.aviso}>
          <Text style={styles.tituloAviso}>Nenhum cartão criado ainda</Text>

          <Text style={styles.textoAviso}>
            Preencha o cadastro primeiro para gerar o seu cartão de visita digital.
          </Text>

          <Pressable style={styles.botaoFinalizar} onPress={() => router.replace('/')}>
            <Text style={styles.textoFinalizar}>Começar agora</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  const nome = params.nome;
  const cargo = params.cargo;
  const empresa = params.empresa || '';
  const anos = params.anos;
  const tecnologia = params.tecnologia;
  const cor = params.cor;

  const inicial = nome.trim().charAt(0).toUpperCase();
  const corCartao = buscarCorCartao(cor);
  const nivel = buscarNivel(Number(anos));

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Seu Cartão</Text>

      <View style={[styles.cartao, { backgroundColor: corCartao }]}>
        <View style={styles.brilhoMaior} />
        <View style={styles.brilhoMenor} />

        <View style={styles.avatar}>
          <Text style={[styles.letraAvatar, { color: corCartao }]}>{inicial}</Text>
        </View>

        <Text style={styles.nome}>{nome}</Text>
        <Text style={styles.cargo}>{cargo}</Text>

        {empresa ? <Text style={styles.empresa}>{empresa}</Text> : null}

        <View style={styles.divisor} />

        <Text style={styles.especialista}>Especialista em</Text>
        <Text style={styles.tecnologia}>{tecnologia}</Text>

        <View style={[styles.badge, { backgroundColor: nivel.fundo }]}>
          <Text style={[styles.textoBadge, { color: nivel.corTexto }]}>{nivel.texto}</Text>
        </View>

        <Text style={styles.experiencia}>{anos} anos de experiência</Text>
      </View>

      <View style={styles.acoes}>
        <Pressable style={styles.botaoEditar} onPress={() => router.back()}>
          <Text style={styles.textoEditar}>Editar dados</Text>
        </Pressable>

        <Pressable style={styles.botaoFinalizar} onPress={() => router.replace('/sucesso')}>
          <Text style={styles.textoFinalizar}>Finalizar</Text>
        </Pressable>
      </View>
    </View>
  );
}

function buscarCorCartao(cor: string) {
  if (cor === 'verde') {
    return '#10b981';
  }

  if (cor === 'roxo') {
    return '#6c63ff';
  }

  return '#3b82f6';
}

function buscarNivel(anos: number) {
  if (anos >= 6) {
    return {
      texto: 'Sênior',
      fundo: '#facc15',
      corTexto: '#4a3500',
    };
  }

  if (anos >= 3) {
    return {
      texto: 'Pleno',
      fundo: '#2563eb',
      corTexto: '#ffffff',
    };
  }

  return {
    texto: 'Júnior',
    fundo: '#e5e7eb',
    corTexto: '#374151',
  };
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8fb',
    padding: 26,
  },
  aviso: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 18,
  },
  tituloAviso: {
    fontSize: 26,
    color: '#202033',
    fontWeight: '800',
    textAlign: 'center',
  },
  textoAviso: {
    color: '#7d7d8a',
    textAlign: 'center',
    lineHeight: 22,
    fontSize: 15,
    maxWidth: 330,
  },
  titulo: {
    fontSize: 26,
    color: '#202033',
    fontWeight: '800',
    marginTop: 28,
    marginBottom: 24,
  },
  cartao: {
    minHeight: 330,
    borderRadius: 20,
    alignItems: 'center',
    padding: 28,
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOpacity: 0.16,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 5,
    },
    elevation: 5,
  },
  brilhoMaior: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 80,
    backgroundColor: 'rgba(255,255,255,0.12)',
    right: -35,
    top: -18,
  },
  brilhoMenor: {
    position: 'absolute',
    width: 70,
    height: 70,
    borderRadius: 50,
    backgroundColor: 'rgba(255,255,255,0.10)',
    right: 12,
    top: 16,
  },
  avatar: {
    width: 78,
    height: 78,
    borderRadius: 48,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: 'rgba(255,255,255,0.35)',
    marginBottom: 16,
  },
  letraAvatar: {
    fontSize: 34,
    fontWeight: '800',
  },
  nome: {
    color: '#ffffff',
    fontSize: 25,
    fontWeight: '800',
  },
  cargo: {
    color: 'rgba(255,255,255,0.86)',
    marginTop: 6,
    fontSize: 13,
  },
  empresa: {
    color: 'rgba(255,255,255,0.72)',
    marginTop: 2,
    fontSize: 12,
  },
  divisor: {
    height: 1,
    width: '70%',
    backgroundColor: 'rgba(255,255,255,0.28)',
    marginVertical: 22,
  },
  especialista: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 13,
  },
  tecnologia: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '800',
    marginTop: 4,
  },
  badge: {
    paddingHorizontal: 22,
    paddingVertical: 8,
    borderRadius: 18,
    marginTop: 18,
  },
  textoBadge: {
    fontWeight: '800',
  },
  experiencia: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 12,
    marginTop: 16,
  },
  acoes: {
    gap: 14,
    marginTop: 30,
  },
  botaoEditar: {
    height: 50,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: '#6c63ff',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
  },
  textoEditar: {
    color: '#6c63ff',
    fontWeight: '800',
  },
  botaoFinalizar: {
    height: 50,
    borderRadius: 9,
    backgroundColor: '#6c63ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textoFinalizar: {
    color: '#ffffff',
    fontWeight: '800',
  },
});