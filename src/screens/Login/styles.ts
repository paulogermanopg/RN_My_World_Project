import styled from 'styled-components/native';

export const BodyLogin = styled.View`
    flex: 2;
    justify-content: space-between;
    background-color: #fff;
    width: 100%;
    border-top-left-radius: 70px;
`;

export const Content = styled.View`
`;

export const TitleForLogin = styled.Text`
    text-align: center;
    color: #000;
    margin-vertical: 5%;
    font-size: 18px;
    letter-spacing: 5px;
`;

export const Input = styled.TextInput`
    border-radius: 10px;
    width: 70%;
    height: 45px;
    background-color: #ccc;
    align-self: center;
    text-align: center;
    margin-vertical: 10px;
    color: #000;
    font-size: 12px;
`;

export const Button = styled.TouchableOpacity`
    align-self: center;
    margin-vertical: 10px;
    background-color: black;
    height: 40px;
    width: 200px;
    align-items: center;
    justify-content: center;
    border-radius: 10px;
`;

export const Footer = styled.View`
    align-items: center;
    justify-content: center;
    margin-bottom: 60px;
`;

export const FooterText = styled.Text`
    text-align: center;
    color: #bbb;
    font-size: 12px;
`;

export const ButtonText = styled.Text`
    color: #fff;
`;

export const RegisterText = styled.Text`
    text-align: center;
    margin-top: 20px;
    color: #ccc;
`;