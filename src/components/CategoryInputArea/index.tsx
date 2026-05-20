import { useState } from "react";
import * as C from './styles';

type Props = {
    onAdd: (category: { tag: string; title: string; color: string; expense: boolean }) => void;
};

export const CategoryInputArea = ({ onAdd }: Props) => {
    const [title, setTitle] = useState('');
    const [tag, setTag] = useState('');
    const [color, setColor] = useState('#000000');
    const [isExpense, setIsExpense] = useState(true);

    const handleAddEvent = () => {
        if (title.trim() === '' || tag.trim() === '') {
            alert('Preencha o Título e a TAg corretamente!');
            return;
        }
        onAdd({
            tag: tag.toLowerCase().trim(),
            title,
            color,
            expense: isExpense
        });

        setTitle('');
        setTag('');
        setColor('#000000');
    };

    return (
        <C.Container>
            <h3>Nova Categoria</h3>
            <C.FormArea>
                <C.InputLabel>
                    <div>Título</div>
                    <input type="text" value={title} onChange={e => setTitle(e.target.value)} placeholder="Ex: Lazer" /> 
                </C.InputLabel>

                <C.InputLabel>
                    <div>Tag (Identificador único)</div>
                    <input type="text" value={tag} onChange={e => setTag(e.target.value)} placeholder="Ex: lazer" />
                </C.InputLabel>

                <C.InputLabel>
                    <div>Cor</div>
                    <input type="color" value={color} onChange={e => setColor(e.target.value)} className="color-input" />
                </C.InputLabel>

                <C.InputLabel>
                    <div>Tipo</div>
                    <select value={isExpense ? 'true' : 'false'} onChange={e => setIsExpense(e.target.value === 'true')}>
                        <option value="true">Despesa</option>
                        <option value="false">Receita</option>
                    </select>
                </C.InputLabel>
                
                <C.Button onClick={handleAddEvent}>
                    Cadastrar Categoria
                </C.Button>

            </C.FormArea>
        </C.Container>
    );
}