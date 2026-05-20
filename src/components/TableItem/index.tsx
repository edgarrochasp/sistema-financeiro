import * as C from './styles';
import { Item } from '../../types/Item';
import { formatDate } from '../../helpers/dataFilter';

type Props = {
    item: Item;
    categories: any;
    onDelete: (id?: number) => void;
}

export const TableItem = ({ item, categories, onDelete }: Props) => {

    // Validação de segurança para garantir que a categoria existe no estado antes de ler as propriedades dela
    const categoryExists = categories && categories[item.category];

     // Valores padrão caso os dados do banco ainda estejam carregando
    const categoryColor = categoryExists ? categories[item.category].color : '#CCC';
    const categoryTitle = categoryExists ? categories[item.category].title : 'Carregando...';
    const isExpense = categoryExists ? categories[item.category].expense : true;

    return (
        <C.TableLine>
            <C.TableColumn>{formatDate(item.date)}</C.TableColumn>
            <C.TableColumn>
                <C.Category color={categoryColor}>
                    {categoryTitle}
                </C.Category>
            </C.TableColumn>
            <C.TableColumn>{item.title}</C.TableColumn>
            <C.TableColumn>
                <C.Value color={isExpense ? 'red' : 'green'}>
                    R$ {item.value.toFixed(2)}
                </C.Value>
            </C.TableColumn>
            <C.TableColumn>
                <button
                    onClick={() => onDelete(item.id)}
                    style={{ backgroundColor: 'transparent', border: 'none', cursor: 'pointer', fontSize: '16px', color: '#FF4D4D' }}
                    title='Excluir Item'
                >
                    🗑️
                </button>
            </C.TableColumn>
        </C.TableLine>
    );
}