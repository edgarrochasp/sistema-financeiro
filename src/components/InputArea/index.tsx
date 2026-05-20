import { useState } from 'react';
import * as C from './styles';
import { Item } from '../../types/Item';

type Props = {
    onAdd: (item: Item) => void;
    categories: any
}

export const InputArea = ({ onAdd, categories }: Props) => {
    //Estados para controlar os inputs
    const [dateField, setDateField] = useState('');
    const [categoryField, setCategoryField] = useState('');
    const [titleField, setTitleField] = useState('');
    const [valueField, setValueField] = useState('');

    // Lista as chaves das categorias para o select
    let categoryKeys: string[] = Object.keys(categories);

    const handleAddEvent = () => {
        let value = parseFloat(valueField)
        //Validação simples
        if (dateField === '' || categoryField === '' || titleField === '' || isNaN(value) || value <= 0) {
            alert("Preencha todos os campos carretamente");
            return;
        } 

        //Cria  o novo item coms os dados do formulario
        onAdd({
            date: new Date(dateField),
            category: categoryField,
            title: titleField,
            value: value
        });
        clearFields();
    }
    
    //Função para limpar os campos após adicionar
    const clearFields = () => {
        setDateField('');
        setCategoryField('');
        setTitleField('');
        setValueField('');
    }
    
    return (
        <C.Container>
            <C.InputLabel>
                <C.InputTitle>Data</C.InputTitle>
                <C.Input type="date" value={dateField} onChange={e => setDateField(e.target.value)}/>
            </C.InputLabel>

            <C.InputLabel>
                <C.InputTitle>Categoria</C.InputTitle>
                <C.Select value={categoryField} onChange={e => setCategoryField(e.target.value)}>
                    <option value="">Selecione...</option>
                    {categoryKeys.map((key, index) => (
                        <option key={index} value={key}>{categories[key].title}</option>
                    ))}
                </C.Select>
            </C.InputLabel>

            <C.InputLabel>
                <C.InputTitle>Título</C.InputTitle>
                <C.Input type="text" value={titleField} onChange={e => setTitleField(e.target.value)} />
            </C.InputLabel>

            <C.InputLabel>
                <C.InputTitle>Valor</C.InputTitle>
                <C.Input type="number" step="0.01" value={valueField} onChange={e => setValueField(e.target.value)} />
            </C.InputLabel>

            <C.InputLabel>
                <C.InputTitle>&nbsp;</C.InputTitle>
                <C.Button onClick={handleAddEvent}>Adicionar</C.Button>
            </C.InputLabel>
        </C.Container>
    );
}