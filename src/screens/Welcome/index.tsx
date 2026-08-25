import React, { useState } from 'react';
import { View, Alert } from 'react-native';
import * as S from './styles';

const Welcome = () => {
  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');

  const login = () => {
    if (!userName || userName.trim() === '') {
      Alert.alert(
        'Erro ao Logar',
        'Por favor, preencha seu email ou nome de usuário.',
      );
    } else if (!password || password.trim() === '') {
      Alert.alert('Erro ao Logar', 'Por favor, digite a sua senha.');
    } else {
      Alert.alert('Parabéns!', 'Você acaba de logar, SQN!');
    }
  };

  return (
    <S.Container>
      <S.TopWelcome>
        <S.Circle />

        <S.LogoText>WELCOME</S.LogoText>
        <S.LogoText>TO MY WORLD</S.LogoText>
      </S.TopWelcome>

      <S.BodyLogin>
        <View>
          <S.TitleForLogin>LOGIN</S.TitleForLogin>
          <S.Input
            placeholder="User name"
            placeholderTextColor="#fff"
            keyboardType="email-address"
            value={userName}
            onChangeText={setUserName}
          />

          <S.Input
            placeholder="Senha"
            placeholderTextColor="#fff"
            keyboardType="default"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <S.Button onPress={() => login()}>
            <S.ButtonText>Entrar</S.ButtonText>
          </S.Button>
        </View>

        <S.Footer>
          <S.FooterText>Sou um rodapé</S.FooterText>
          <S.FooterText>Bem-vindo ao meu mundoº</S.FooterText>
        </S.Footer>
      </S.BodyLogin>
    </S.Container>
  );
};

export default Welcome;
