import React, { useState, useRef } from 'react';
import {
  Alert,
  TouchableOpacity,
  Modal,
  Animated,
  PanResponder,
  View,
} from 'react-native';
import * as S from './styles';

type RegisterProps = {
  visible: boolean;
  onClose: () => void;
};

export default function Register({ onClose, visible }: RegisterProps) {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [repeatPassword, setRepeatPassword] = useState<string>('');

  // função para fechar o modal e limpar os dados
  const handleClose = () => {
    setEmail('');
    setPassword('');
    setRepeatPassword('');

    onClose();
  };

  // posição vertical do modal animado
  const translateY = useRef(new Animated.Value(0)).current;

  // funçao do gesture
  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gestureState) => {
        // começa com gestos apenas arrastando para baixo
        return gestureState.dy > 0;
      },
      onPanResponderMove: (_, gestureState) => {
        // move o modal junto com gesto
        translateY.setValue(gestureState.dy);
      },
      onPanResponderRelease: (_, gestureState) => {
        // se arrastar bastante ele fecha o modal
        if (gestureState.dy > 120) {
          Animated.timing(translateY, {
            toValue: 600,
            duration: 200,
            useNativeDriver: true,
          }).start(() => {
            setTimeout(() => {
              translateY.setValue(0);
            }, 50);
            handleClose();
          });
        } else {
          // faz voltar para o lugar se não arrastar o suficiente
          Animated.spring(translateY, {
            toValue: 0,
            useNativeDriver: true,
          }).start();
        }
      },
    }),
  ).current;


  // validação do e-mail
  const isValidEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  //função para cadastro (vamos melhorar depois)
  const registerUser = () => {
    if (!email || email.trim() === '') {
      Alert.alert('Erro ao cadastrar', 'Por favor preencha seu e-mail');
      return;
    }
    if (!isValidEmail(email)) {
      Alert.alert('Erro ao cadastrar', 'Por favor digite um email válido');
      return;
    }
    if (!password || password.trim() === '') {
      Alert.alert('Erro ao cadastrar', 'Por favor preencha sua senha');
      return;
    }
    if (!repeatPassword || repeatPassword.trim() === '') {
      Alert.alert('Erro ao cadastrar', 'Por favor confirme a sua senha');
      return;
    }
    if (password !== repeatPassword) {
      Alert.alert('Erro ao cadastrar', 'As senhas não coincidem');
      return;
    }

    Alert.alert('Parabéns', 'Você agora faz parte do world!');
    onClose();
  };

  return (
    <S.Container {...panResponder.panHandlers}>
      <Modal
        visible={visible}
        animationType="slide"
        transparent
        onRequestClose={handleClose}
      >
        <S.Overlay>
          <Animated.View style={{ transform: [{ translateY }] }}>
            <S.ModalContent>
              <S.Handle />

              <S.Title>Cadastro</S.Title>

              <S.Input
                placeholder="E-mail"
                placeholderTextColor="#fff"
                keyboardType="email-address"
                value={email}
                onChangeText={setEmail}
              />

              <S.Input
                placeholder="Senha"
                placeholderTextColor="#fff"
                keyboardType="default"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
              />

              <S.Input
                placeholder="Repita a senha"
                placeholderTextColor="#fff"
                keyboardType="default"
                secureTextEntry
                value={repeatPassword}
                onChangeText={setRepeatPassword}
              />

              <S.RegisterButton onPress={() => registerUser()}>
                <S.ButtonText>Cadastrar</S.ButtonText>
              </S.RegisterButton>

              <TouchableOpacity onPress={handleClose}>
                <S.CloseText>Fechar</S.CloseText>
              </TouchableOpacity>
            </S.ModalContent>
          </Animated.View>
        </S.Overlay>
      </Modal>
    </S.Container>
  );
}
