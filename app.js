const express = require('express');
const exphbs = require('express-handlebars');
const methodOverride = require('method-override');

const app = express();
const sequelize = require('./bd');
const Estudante = require('./models/estudante');

app.use(methodOverride('_method'));
app.use(express.urlencoded({ extended: true }));

app.engine('handlebars', exphbs.engine({ defaultLayout: false }));
app.set('view engine', 'handlebars');



app.get('/', async (req, res) => {
  const estudantes = await Estudante.findAll({ raw: true });
  res.render('listarEstudantes', { estudantes });
});



app.get('/estudantes/create', (req, res) => {
  res.render('cadastrarEstudante');
});



app.post('/estudantes', async (req, res) => {
   const nome = req.body.nome;
   const idade = req.body.idade;
  await Estudante.create({
    nome: nome,
    idade: idade
  });

  res.redirect('/');
});



app.delete('/estudante/:id', async (req, res) => {
  await Estudante.destroy({
    where: { id: req.params.id }
  });

  res.redirect('/');
});



app.get('/estudantes/:id/edit', async (req, res) => {
  const estudante = await Estudante.findOne({
    where: { id: req.params.id },
    raw: true
  });

  res.render('editarEstudante', { estudante });
});



app.put('/estudantes', async (req, res) => {
  await Estudante.update(
    {
      nome: req.body.nome,
      idade: req.body.idade
    },
    {
      where: { id: req.body.id }
    }
  );

  res.redirect('/');
});



async function conectarcombd() {
  try {
    await sequelize.sync();
    console.log('Conexão com o banco de dados estabelecida com sucesso!');
  } catch (erro) {
    console.error('Erro ao conectar:', erro);
  }
}

conectarcombd();

app.listen(3000, () => console.log('Servidor em execução'));