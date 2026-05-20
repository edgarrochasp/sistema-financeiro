import * as C from './App.styles';
import { Item } from './types/Item';
import { useEffect, useState } from 'react';
import { filterListByMonth, getCurrentMonth } from './helpers/dataFilter';
import { TableArea } from './components/TableArea';
import { InfoArea } from './components/InfoArea';
import { InputArea } from './components/InputArea';
import { CategoryInputArea } from './components/CategoryInputArea';

const App = () => {
  const [list, setList] = useState<Item[]>([]);
  const [categories, setCategories] = useState<any>({});
  const [filteredList, setFilteredList] = useState<Item[]>([]);
  const [currentMonth, setCurrentMonth] = useState(getCurrentMonth());
  const [income, setIncome] = useState(0);
  const [expense, setExpense] = useState(0);

  useEffect(() => {
    const loadData = async () => {
      try {
        //Buscar Categoria
        const catRes = await fetch('http://localhost:3001/categories');
        const catData = await catRes.json();

        // Converter o array do SQL para o formato de objeto que o app usa
        let catObj: any = {};
        catData.forEach((item: any) => {
          catObj[item.tag] = {
            title: item.title,
            color: item.color,
            expense: item.expense
          };
        });

        // ADICIONADO: Salva o objeto gerado no estado do React
        setCategories(catObj);

        // Buscar Itens
        const response = await fetch('http://localhost:3001/items');
        if (!response.ok) {
          throw new Error('Resposta do servidor não foi OK');
        }

        const data = await response.json();

        if (Array.isArray(data)) {
          const formattedData = data.map((item: any) => ({
            ...item,
            date: new Date(item.date)
          }));
          setList(formattedData);
        } else {
          console.error("Dados recebidos não sÃo um array:", data);
        }
      } catch (error) {
        console.error("Erro ao carregar dados", error)
      }
    };
    loadData();
  }, []);

  //Filtart a lista sempre que houver mudanças
  useEffect(() => {
    setFilteredList(filterListByMonth(list, currentMonth))
  }, [list, currentMonth]);

  useEffect(() => {
    let incomeCount = 0;
    let expenseCount = 0;

    for (let i in filteredList) {
      const categoryKey = filteredList[i].category;
      if (categories[categoryKey]) {
        if (categories[categoryKey].expense) {
          expenseCount += filteredList[i].value;
        } else {
          incomeCount += filteredList[i].value
        }
      }
    }

    setIncome(incomeCount);
    setExpense(expenseCount);
  }, [filteredList, categories]);

  const handleMonthChange = (newMonth: string) => {
    setCurrentMonth(newMonth);
  }

  const handleAddItem = async (item: Item) => {
    try {
      const response = await fetch('http://localhost:3001/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          date: item.date.toISOString().split('T')[0],
          category: item.category,
          title: item.title,
          value: item.value
        })
      });
      if (response.ok) {
        setList([...list, item]);
      }
    } catch (error) {
      alert("Erro ao conectar com o servidor");
    }
  };

  //Função para cadastrar nova categoria no Bnco e no Estado
  const handleAddCategory = async (newCategory: { tag: string; title: string; color: string; expense: boolean }) => {
    try {
      const response = await fetch('http://localhost:3001/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newCategory)
      });

      if (response.ok) {
        // Atualiza o estado local para exibir a nova categoria imediatamente na tela
        setCategories((prev: any) => ({
          ...prev,
          [newCategory.tag]: {
            title: newCategory.title,
            color: newCategory.color,
            expense: newCategory.expense
          }
        }));
        alert("Categoria adicionada com sucesso!");
      } else {
        alert("Erro ao salvar categoria no servidor.");
      }
    } catch (error) {
      console.error("Erro na requisição da categoria:", error);
      alert("Erro ao conectar com o servidor");
    }
  };

  //Função para deletart um item da tabela
  const handleDeleteItem = async (id?: number) => {
    if (!id) return;
    if (window.confirm("Tem certeza que deseja excluir este item?")) {
      try {
        const response = await fetch(`http://localhost:3001/items/${id}`, {
          method: 'DELETE'
        });

        if (response.ok) {
          setList(list.filter(item => item.id !== id));
        } else {
          alert("Erro ao deletar o item no servidor");
        }
      } catch (error) {
        console.error("Erro na requisição DELETE", error);
        alert("Erro ao conectar com o servidor");
      }
    }
  };

  return (
    <C.Container>
      <C.Header>
        <C.HeaderText>Sistema Financeiro</C.HeaderText>
      </C.Header>
      <C.Body>
        <InfoArea
          currentMonth={currentMonth}
          onMonthChange={handleMonthChange}
          income={income}
          expense={expense}
        />

        {/* ADICIONADO: Componete de Input de novas categorias */}
        <CategoryInputArea onAdd={handleAddCategory} />
        
        {/* AJUSTE: Passando o estado dinâmico de categorias para os componentes filhos */}
        <InputArea onAdd={handleAddItem} categories={categories} />

        <TableArea list={filteredList} categories={categories} onDelete={handleDeleteItem} />
      </C.Body>
    </C.Container>
  );
};

export default App;