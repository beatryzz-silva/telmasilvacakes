 Telma Silva Cakes

Sistema web desenvolvido para apresentação de produtos de confeitaria, permitindo a visualização de bolos e tortas, além do envio de pedidos personalizados.

 Sobre o Projeto

O Telma Silva Cakes é um catálogo digital desenvolvido para divulgar produtos de confeitaria de forma moderna e intuitiva. O sistema apresenta bolos e tortas com imagens, descrição e preço, permitindo que o cliente realize uma solicitação de encomenda através de um formulário.

 Funcionalidades

 Visualização de bolos e tortas
 Filtro por categoria
 Exibição de imagens dos produtos
 Exibição de preços e descrições
 Selos de destaque nos produtos
 Formulário de encomenda
 Integração com banco de dados PostgreSQL
 Interface responsiva
 Links para WhatsApp e Instagram

 Tecnologias Utilizadas

 Front-end

 HTML5
 CSS3
 JavaScript

 Back-end

 Node.js
 Express.js

 Banco de Dados

 PostgreSQL

 Estrutura do Projeto

telmasilvacakes

├── front-end

│ ├── index.html

│ ├── pedido.html

│ ├── style.css

│ ├── script.js

│ ├── pedido.js

│ └── imagens

│

├── back-end

│ ├── index.js

│ ├── controller.js

│ ├── repository.js

│ └── database.js

│

 Banco de Dados

O sistema utiliza PostgreSQL para armazenar os produtos da confeitaria.

 Criação da tabela

```sql
CREATE TABLE produtos (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100),
    descricao VARCHAR(255),
    preco NUMERIC(10,2),
    categoria VARCHAR(20),
    foto VARCHAR(255)
);
```

 Inserção dos Produtos

```sql
INSERT INTO produtos
(nome, descricao, preco, categoria, foto)
VALUES

-- BOLOS

('Bolo Ninho com Morango',
'Recheio de leite ninho e morango',
120.00,
'bolo',
'imagens/bolo1.png'),

('Bolo Brigadeiro Gourmet',
'Chocolate e brigadeiro artesanal',
110.00,
'bolo',
'imagens/bolo2.png'),

('Bolo Dois Amores',
'Chocolate branco e preto',
115.00,
'bolo',
'imagens/bolo3.png'),

('Bolo Prestígio',
'Chocolate com coco',
105.00,
'bolo',
'imagens/bolo4.png'),

('Bolo Ferrero Rocher',
'Chocolate premium',
140.00,
'bolo',
'imagens/bolo5.png'),

('Bolo Red Velvet',
'Massa vermelha e cream cheese',
130.00,
'bolo',
'imagens/bolo6.png'),

('Bolo Alpino',
'Chocolate Alpino',
125.00,
'bolo',
'imagens/bolo7.png'),

('Bolo Chocolate Supremo',
'Chocolate intenso',
135.00,
'bolo',
'imagens/bolo8.png'),

-- TORTAS

('Torta de Morango',
'Morangos frescos',
85.00,
'torta',
'imagens/torta1.png'),

('Torta Holandesa',
'Creme e biscoito',
90.00,
'torta',
'imagens/torta2.png'),

('Torta de Limão',
'Limão suave',
75.00,
'torta',
'imagens/torta3.png'),

('Torta de Maracujá',
'Maracujá natural',
80.00,
'torta',
'imagens/torta4.png'),

('Torta Sensação',
'Morango e chocolate',
95.00,
'torta',
'imagens/torta5.png'),

('Torta Oreo',
'Creme Oreo',
90.00,
'torta',
'imagens/torta6.png'),

('Torta Alemã',
'Receita tradicional',
85.00,
'torta',
'imagens/torta7.png'),

('Torta Chocolate',
'Chocolate cremoso',
95.00,
'torta',
'imagens/torta8.png');
```

Consulta dos Produtos

```sql
SELECT * FROM produtos;
```

 Estrutura da Tabela

| Campo     | Tipo          |
| --------- | ------------- |
| id        | SERIAL        |
| nome      | VARCHAR(100)  |
| descricao | VARCHAR(255)  |
| preco     | NUMERIC(10,2) |
| categoria | VARCHAR(20)   |
| foto      | VARCHAR(255)  |

O banco de dados é utilizado para armazenar os produtos exibidos no catálogo da Telma Silva Cakes.


 Desenvolvido por

  Natália Beatryz 

Projeto acadêmico desenvolvido para a disciplina de Desenvolvimento Web.
