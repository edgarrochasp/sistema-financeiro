require('dotenv').config();
const express = require('express');
const sql = require('mssql');
const cors = require('cors');

// Teste de debug: adicione isso logo abaixo dos requires
console.log("Configuração carregada do ENV:");
console.log("Server:", process.env.DB_SERVER);
console.log("User:", process.env.DB_USER);

const app = express();
app.use(express.json());
app.use(cors()); //Permite que o React (porta 3000) fale com o Node (porta 3001)

const dbConfig = {
    user: process.env.DB_USER,
    password: process.env.DB_PWD,
    server: process.env.DB_SERVER || "localhost",
    database: process.env.DB_NAME,
    options: {
        encrypt: false,
        trustServerCertificate: true
    },
    port:1433
};

//Rota para BUSCAR os itens (GET)
app.get('/items', async (req, res) => {
    try {
        let pool = await sql.connect(dbConfig);
        let result = await pool.request().query("SELECT * FROM FinanceItems ORDER BY date DESC");
        res.json(result.recordset);
    } catch (err) {
        // OLHE PARA O TERMINAL DO NODE QUANDO A PÁGINA CARREGAR
        console.log("ERRO AO BUSCAR ITENS NO SQL:");
        console.error(err);
        res.status(500).send(err.message);
    }
});

// ROta para Listar categorias
app.get('/categories', async (req, res) => {
    try {
        let pool = await sql.connect(dbConfig);
        let result = await pool.request().query("SELECT * FROM Categories");
        res.json(result.recordset);
    } catch (err) {
        res.status(500).send(err.message);
    }
});

//Rota para SALVAR um novo item (POST)
app.post('/items', async (req, res) => {
    try {
        const { date, category, title, value } = req.body;
        let pool = await sql.connect(dbConfig);

        await pool.request()
            .input('date', sql.Date, date)
            .input('category', sql.VarChar, category)
            .input('title', sql.VarChar, title)
            .input('value', sql.Decimal(10, 2), value)
            .query("INSERT INTO FinanceItems (date, category, title, value) VALUES (@date, @category, @title, @value)");
        res.status(201).json({ message: "Salvo com sucesso!" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

//Rota para SALVAR nova categoria
app.post('/categories', async (req, res) => {
    try {
        const { tag, title, color, expense } = req.body;
        let pool = await sql.connect(dbConfig);
        await pool.request()
            .input('tag', sql.VarChar, tag)
            .input('title', sql.VarChar, title)
            .input('color', sql.VarChar, color)
            .input('expense', sql.Bit, expense)
            .query("INSERT INTO Categories (tag, title, color, expense) VALUES (@tag, @title, @color, @expense)");
        res.status(201).send("Categoria criada!");
    } catch (err) {
        res.status(500).send(err.message);
    }
});

//Rota para DELETAR um item
app.delete('/items/:id', async (req, res) => {
    try {
        const { id } = req.params;
        let pool = await sql.connect(dbConfig);
        await pool.request()
            .input('id', sql.Int, id)
            .query("DELETE FROM FinanceItems WHERE id = @id");
        
        res.json({ message: "Item deletado com sucesso!"})
    } catch (err) {
        console.error("ERRO AO DELETAR ITEM DO SQL", err);
        res.status(500).send(err.message);
    }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));