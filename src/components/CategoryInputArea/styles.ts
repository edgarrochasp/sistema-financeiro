import styled from "styled-components";

export const Container = styled.div`
    background-color: #FFF;
    box-shadow: 0px 0px 5px #CCC;
    border-radius: 10px;
    padding: 20px;
    margin-top: 20px;

    h3 {
        margin-top: 0;
        margin-bottom: 15px;
        color: #333;
    }
`;

export const FormArea = styled.div`
    display: flex;
    gap: 15px;
    align-items: flex-end;
    flex-wrap: wrap;
`;

export const InputLabel = styled.label`
    flex: 1;
    min-width: 150px;

    div {
        font-weight: bold;
        margin-bottom: 5px;
        color: #555;
    }

    input, select {
        width: 100%;
        height: 35px;
        padding: 0 10px;
        border: 1px solid lightblue;
        border-radius: 5px;
        box-sizing: border-box;
    }

    input[type="color"] {
        padding: 0;
        cursor: pointer;
        width: 60px;
    }
`;

export const Button = styled.button`
    height: 35px;
    padding: 0 20px;
    border: none;
    border-radius: 5px;
    background-color: #4CAF50;
    color: white;
    font-weight: bold;
    cursor: pointer;
    transition: background-color 0.2s;

    &:hover {
        background-color: #45a049;
    }
`;