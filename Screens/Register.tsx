import React, { useState } from "react"
import { StyleSheet, Text, View, TextInput, Button, Alert } from "react-native"
import { auth } from '../firebase'
import { createUserWithEmailAndPassword } from "firebase/auth"
import { useNavigation } from "@react-navigation/native"
import { NativeStackNavigationProp } from "@react-navigation/native-stack"
import { RootStackParamList } from "../App"

type RegisterScreenProp = NativeStackNavigationProp<RootStackParamList, 'Register'>

export default function Register(){
    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')

    const navigation = useNavigation<RegisterScreenProp>()

    const cadastrar = () => {
        createUserWithEmailAndPassword(auth, email, senha)
        .then(() => {
            Alert.alert("Sucesso", "Conta criada")
            navigation.replace('Home')
        })
        .catch((erro) => {
            Alert.alert("Erro", erro.message)
        })
    }
    return(
        <View style={styles.container}>
            <Text>
                Login
            </Text>
            <TextInput
                placeholder="E-mail"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
            />
            <TextInput
                placeholder="Senha"
                value={senha}
                onChangeText={setSenha}
                secureTextEntry
            />
            <Button title='Cadastrar' onPress={cadastrar}/>
            <Button title='Voltar para login' onPress={() => navigation.goBack()}/>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title:{
    fontSize: 24
  }
})