import { router } from 'expo-router';
import { useState } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

type CorCartao = 'azul' | 'verde' | 'roxo';

export default function Cadastro() {
  const [nome, setNome] = useState('');
  const [cargo, setCargo] = useState('');
  const [empresa, setEmpresa] = useState('');
  const [anos, setAnos] = useState('');
  const [tecnologia, setTecnologia] = useState('');
  const [cor, setCor] = useState<CorCartao>('azul');

  const [erroNome, setErroNome] = useState('');
  const [erroCargo, setErroCargo] = useState('');
  const [erroAnos, setErroAnos] = useState('');
  const [erroTecnologia, setErroTecnologia] = useState('');

  function validarFormulario() {
    let temErro = false;
    const anosConvertido = Number(anos.replace(',', '.'));

    setErroNome('');
    setErroCargo('');
    setErroAnos('');
    setErroTecnologia('');

    if (nome.trim().length < 3) {
      setErroNome('Informe um nome com pelo menos 3 caracteres.');
      temErro = true;
    }

    if (cargo.trim().length === 0) {
      setErroCargo('Informe seu cargo.');
      temErro = true;
    }

    if (anos.trim().length === 0 || Number.isNaN(anosConvertido) || anosConvertido <= 0) {
      setErroAnos('Informe um número maior que zero.');
      temErro = true;
    }

    if (tecnologia.trim().length === 0) {
      setErroTecnologia('Informe sua tecnologia favorita.');
      temErro = true;
    }

    if (temErro) {
      return;
    }

    router.push({
      pathname: '/preview',
      params: {
        nome: nome.trim(),
        cargo: cargo.trim(),
        empresa: empresa.trim(),
        anos: String(anosConvertido),
        tecnologia: tecnologia.trim(),
        cor,
      },
    });
  }

  return (
    <KeyboardAvoidingView
      style={styles.tela}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.titulo}>Criar cartão</Text>
        <Text style={styles.subtitulo}>Preencha seus dados de dev</Text>

        <Text style={styles.label}>Nome completo</Text>
        <TextInput
          style={[styles.input, erroNome ? styles.inputErro : null]}
          value={nome}
          onChangeText={setNome}
          placeholder="Digite seu nome"
          placeholderTextColor="#999"
        />
        {erroNome ? <Text style={styles.erro}>{erroNome}</Text> : null}

        <Text style={styles.label}>Cargo</Text>
        <TextInput
          style={[styles.input, erroCargo ? styles.inputErro : null]}
          value={cargo}
          onChangeText={setCargo}
          placeholder="Digite seu cargo"
          placeholderTextColor="#999"
        />
        {erroCargo ? <Text style={styles.erro}>{erroCargo}</Text> : null}

        <Text style={styles.label}>Empresa (opcional)</Text>
        <TextInput
          style={styles.input}
          value={empresa}
          onChangeText={setEmpresa}
          placeholder="Digite sua empresa"
          placeholderTextColor="#999"
        />

        <Text style={styles.label}>Anos de experiência</Text>
        <TextInput
          style={[styles.input, erroAnos ? styles.inputErro : null]}
          value={anos}
          onChangeText={setAnos}
          placeholder="Anos de experiência"
          placeholderTextColor="#999"
          keyboardType="numeric"
        />
        {erroAnos ? <Text style={styles.erro}>{erroAnos}</Text> : null}

        <Text style={styles.label}>Tecnologia favorita</Text>
        <TextInput
          style={[styles.input, erroTecnologia ? styles.inputErro : null]}
          value={tecnologia}
          onChangeText={setTecnologia}
          placeholder="React Native"
          placeholderTextColor="#999"
        />
        {erroTecnologia ? <Text style={styles.erro}>{erroTecnologia}</Text> : null}

        <Text style={styles.labelCor}>Cor do cartão</Text>

        <View style={styles.cores}>
          <Pressable
            style={[styles.botaoCor, cor === 'azul' ? styles.botaoSelecionado : null]}
            onPress={() => setCor('azul')}
          >
            <View style={[styles.ponto, { backgroundColor: '#3b82f6' }]} />
            <Text style={styles.textoCor}>Azul</Text>
          </Pressable>

          <Pressable
            style={[styles.botaoCor, cor === 'verde' ? styles.botaoSelecionado : null]}
            onPress={() => setCor('verde')}
          >
            <View style={[styles.ponto, { backgroundColor: '#10b981' }]} />
            <Text style={styles.textoCor}>Verde</Text>
          </Pressable>

          <Pressable
            style={[styles.botaoCor, cor === 'roxo' ? styles.botaoSelecionado : null]}
            onPress={() => setCor('roxo')}
          >
            <View style={[styles.ponto, { backgroundColor: '#6c63ff' }]} />
            <Text style={styles.textoCor}>Roxo</Text>
          </Pressable>
        </View>

        <Pressable style={styles.botaoPrincipal} onPress={validarFormulario}>
          <Text style={styles.textoBotaoPrincipal}>Gerar Cartão</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#f8f8fb',
  },
  container: {
    flexGrow: 1,
    padding: 26,
  },
  titulo: {
    fontSize: 30,
    fontWeight: '800',
    color: '#202033',
    marginTop: 18,
  },
  subtitulo: {
    color: '#7d7d8a',
    marginTop: 4,
    marginBottom: 18,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: '#3d3d48',
    marginBottom: 5,
  },
  input: {
    height: 44,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#dedee6',
    borderRadius: 9,
    paddingHorizontal: 14,
    color: '#202033',
    marginBottom: 10,
  },
  inputErro: {
    borderColor: '#ef4444',
  },
  erro: {
    color: '#ef4444',
    fontSize: 12,
    marginTop: -6,
    marginBottom: 8,
  },
  labelCor: {
    fontSize: 13,
    fontWeight: '700',
    color: '#3d3d48',
    marginTop: 12,
    marginBottom: 8,
  },
  cores: {
    flexDirection: 'row',
    gap: 10,
  },
  botaoCor: {
    flex: 1,
    height: 38,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#dedee6',
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 7,
  },
  botaoSelecionado: {
    borderColor: '#3b82f6',
    borderWidth: 2,
  },
  ponto: {
    width: 12,
    height: 12,
    borderRadius: 8,
  },
  textoCor: {
    color: '#6f6f7b',
    fontSize: 13,
    fontWeight: '600',
  },
  botaoPrincipal: {
    height: 54,
    backgroundColor: '#6c63ff',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 32,
    marginBottom: 20,
  },
  textoBotaoPrincipal: {
    color: '#ffffff',
    fontWeight: '800',
  },
});