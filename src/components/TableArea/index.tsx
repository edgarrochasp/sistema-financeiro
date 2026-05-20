import { Item } from '../../types/Item';
import * as C from './styles';
import { TableItem } from '../TableItem';

type Props = {
    list: Item[];
    categories: any;
    onDelete: (id?: number) => void;
}

export const TableArea = ({ list, categories, onDelete }: Props) => {
    return (
        <C.Table>
            <thead>
                <tr>
                    <C.TableHeadColumn width={100}>Data</C.TableHeadColumn>
                    <C.TableHeadColumn width={130}>Categoria</C.TableHeadColumn>
                    <C.TableHeadColumn>Título</C.TableHeadColumn>
                    <C.TableHeadColumn width={150}>Valor</C.TableHeadColumn>
                    <C.TableHeadColumn width={50}>Ações</C.TableHeadColumn>
                </tr>
            </thead>
            <tbody>
                {list.map((item, index) => (
                    <TableItem key={index} item={item} categories={categories} onDelete={onDelete} />
                ))}
            </tbody>
        </C.Table>
    );
}