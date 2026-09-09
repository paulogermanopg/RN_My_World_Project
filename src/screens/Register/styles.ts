import styled from 'styled-components/native';

export const Container = styled.View`
    justify-content: center;
    padding: 24px;
    background-color: #fff;
`;

export const Overlay = styled.View`
    flex: 1;
    justify-content: flex-end;
    background-color: transparent;
`;

export const ModalContent = styled.View`
    background-color: #fff;
    padding: 24px;
    border-top-left-radius: 70px;
    min-height: 70%;
`;

export const Handle = styled.View`
    width: 50px;
    height: 5px;
    background-color: #ccc;
    border-radius: 4px;
    align-self: center;
    margin-bottom: 20px;
`;

export const Title = styled.Text`
    font-size: 32px;
    font-weight: bold;
    margin-bottom: 30px;
    color: #000;
    align-self: center;
`;

export const Input = styled.TextInput`
    border-radius: 10px;
    width: 90%;
    height: 45px;
    background-color: #ccc;
    align-self: center;
    text-align: center;
    margin-vertical: 10px;
    color: #000;
    font-size: 12px;
`;

export const RegisterButton = styled.TouchableOpacity`
    background-color: #111111;
    padding: 16px;
    border-radius: 12px;
    margin-top: 10px; 
`;

export const ButtonText = styled.Text`
    color: #fff;
    text-align: center;
    font-weight: 600;
`;

export const CloseText = styled.Text`
    color: #aaa;
    text-align: center;
    margin-top: 20px;
    font-weight: 500;
`;