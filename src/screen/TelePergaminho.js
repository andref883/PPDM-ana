import React from "react";
import {View, Text, TextInput, TouchableOpacity, 
  Alert, StyleSheet} from 'react-native';


export function TelaPergaminho({route, navigation}){
  const missaoRecebida = route.params?.missaoSelecionada;

  const[titulo, setTitulo] = useState(missaoRecebida ? missaoRecebida.titulo : '');
  const[xp, setXp] = useState(missaoRecebida ? missaoRecebida.xp.toString(): '');


  const salvarMissao = () => {
    try{
      if (titulo.trim() === '' || xp.trim() === ''){

          throw new Error('Os epaços não podem ficar vazios!');
      }
   
     const numeroXp =parseInt(xp); 
    if (isNaN(numeroXp)){
      throw new Error("Digite apenas valores numéricos!");
    }  

    Alert.alert("Sucesso!", "Missão registrada com sucesso!");

    navigation.goBack();


    } catch(erro){
        Alert.alert("Falha na missão", erro.message);
      
    }

  }

  return(
      

    <View style={styles.container}>
      <Text style={styles.titulo}>Detalhes da missão</Text>.
      <TextInput
      style={styles.input}
      placeholder="Digite a sua missão..."
      value={titulo}
      onChangeText={setTitulo}
      />
      <TextInput
      style={styles.input}
      placeholder="Recompensa (Ex: 500xp"
      value={xp}
      onChangeText={setXp}
      keyboardType="numeric"
      />
      <TouchableOpacity style={styles.botaoSalvar} onPress={salvarMissao}>
        <Text style={styles.textoBotao}>Salvar Missão</Text>
      </TouchableOpacity>
    </View>
  )


}

const styles = StyleSheet.create({
  container:{
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5dc',
    padding: 20
  },
  titulo:{
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#4a4a4a'
  },
  input:{
    width: '100%',
    height: 50,
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ccc'
  },
  botaoSalvar:{
    width: '100%',
    height: 50,
    backgroundColor: '#8b4513',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    marginTop: 10
  },
  textoBotao:{
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold'
  }
})