import React, { useState } from 'react';
import Login from '../Login';
import * as S from './styles';
import Register from '../Register';

const Welcome = () => {
  const [registerVisible, setRegisterVisible] = useState<boolean>(false);

  return (
    <S.Container>
      <S.TopWelcome>
        <S.Circle />

        <S.LogoText>WELCOME</S.LogoText>
        <S.LogoText>TO MY WORLD</S.LogoText>
      </S.TopWelcome>

      <Login onOpenRegister={() => setRegisterVisible(true)} />

      <Register
        visible={registerVisible}
        onClose={() => setRegisterVisible(false)}
      />
    </S.Container>
  );
};

export default Welcome;
