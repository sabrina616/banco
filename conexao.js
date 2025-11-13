const express = require('express');
const mysql = require('mysql2/promise');
const path = require('path');

const app = express();
const PORT = 3000;

// ⚙️ Configuração da conexão com o MySQL
const dbConfig = {
  host: 'localhost',
  port: 3306, // porta padrão do MySQL (adicione se estava em branco)
  user: 'root', // altere se o seu usuário for diferente
  password: 'password', // coloque sua senha
  database: 'pontos_turisticos'
};

app.use(express.json()); // para ler JSON no body das requisições
app.use(express.static(path.join(__dirname, 'public'))); // pasta com o HTML, CSS, JS

// listar pontos turísticos
app.get('/api/locais', async (req, res) => {
  try {
    const conexao = await mysql.createConnection(dbConfig);
    const [rows] = await conexao.execute('SELECT * FROM locais');
    await conexao.end();
    res.json(rows);
  } catch (erro) {
    console.error('Erro ao buscar pontos turísticos:', erro);
    res.status(500).json({ erro: 'Erro ao buscar pontos turísticos' });
  }
});

//add 
// novo ponto turístico
app.post('/api/locais', async (req, res) => {
  const { nome, descricao } = req.body;

  if (!nome || !descricao) {
    return res.status(400).json({ erro: 'Preencha todos os campos!' });
  }

  try {
    const conexao = await mysql.createConnection(dbConfig);
    await conexao.execute(
      'INSERT INTO locais (nome, descricao) VALUES (?, ?)',
      [nome, descricao]
    );
    await conexao.end();

    res.json({ mensagem: 'Ponto turístico adicionado com sucesso!' });
  } catch (erro) {
    console.error('Erro ao adicionar ponto:', erro);
    res.status(500).json({ erro: 'Erro ao adicionar ponto turístico' });
  }
});

app.delete('/api/locais/:id', async (req, res) => {
  const { id } = req.params;
     console.log('Deletando ponto turístico99899 com ID:', id);
  try {
    const conexao = await mysql.createConnection(dbConfig);
    const [resultado] = await conexao.execute(
      'DELETE FROM locais WHERE id_local = ?',
      [id]
    );
      console.log('Deletando ponto turístico0000 com ID:', id);
    await conexao.end();

    if (resultado.affectedRows === 0) {   console.log('Deletando ponto turístico666668787 com ID:', id);
      return res.status(404).json({ erro: 'Ponto turístico não encontrado!' }); 
      
    }

    res.json({ mensagem: 'Ponto turístico deletado com sucesso!' });
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
});


// 🚀 Inicia o servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});

