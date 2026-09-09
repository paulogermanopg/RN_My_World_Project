import styled from 'styled-components/native';

export const Container = styled.View`
    flex: 1;
    justify-content: center;
    background-color: #1F1F1F;
    width: 100%;
`;

export const TopWelcome = styled.View`
    flex: 1;
    justify-content: flex-end;
    padding-vertical: 10%;
    align-items: center;
`;

export const LogoText = styled.Text`
    color: #fff;
    font-size: 20px;
    letter-spacing: 5px;
`;

export const Circle = styled.View`
    width: 120px;
    height: 120px;
    border-radius: 60px;
    background-color: #fff;
    margin-bottom: 20px;
`;