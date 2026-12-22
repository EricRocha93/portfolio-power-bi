# Eric Rocha — Portfólio Power BI

Portfólio em formato de site com exemplos do meu trabalho com dados e Business Intelligence no varejo alimentar.

**Site:** https://ericrocha93.github.io/portfolio-power-bi/

## Sobre

Sou analista de dados com foco em Business Intelligence para o varejo, também professor de Power BI. Meu trabalho é organizar dados de compra, venda, estoque, margem, ruptura, inventário e perdas para transformar informação solta em leitura prática para a área comercial — compradores, gerência e liderança comercial, com indicadores seguidos diretamente por cerca de 25 pessoas.

Este repositório guarda a versão pública do meu portfólio. A página apresenta minha trajetória, habilidades e painéis que implementei em uma operação de supermercado, com atualização diária dos dados, sem citar a empresa e sem exibir dados internos. Também inclui um pacote demonstrativo sintético e currículo em PDF.

## Cases apresentados

### 1. Vendas e margem

Acompanhamento de vendas e margem para entender resultado, mix e desempenho comercial com mais clareza.

### 2. Ruptura de estoque zero × ruptura de vendas

Dois olhares diferentes sobre disponibilidade:

- **Ruptura de estoque zero:** item ativo com saldo zerado.
- **Ruptura de vendas:** item com saldo, mas sem venda por um período maior do que o esperado para o seu giro.

O limite de dias sem venda variava conforme a curva do item na loja: mais curto para itens de maior giro e mais longo para itens de menor giro. Produtos com estoque zero ficavam fora da base da ruptura de vendas.

### 3. Cobertura de estoque

Leitura do saldo em dias de venda:

```text
cobertura em dias = estoque disponível ÷ venda média diária
```

A venda média diária era calculada em uma janela móvel recente. A cobertura era interpretada junto do prazo de reposição, do intervalo entre pedidos e da necessidade de estoque de segurança, para antecipar risco de falta e também identificar excesso.

### 4. Quebras: perda identificada × perda não identificada

Também implementei o acompanhamento de quebras, separando dois tipos de perda que pedem leituras diferentes:

- **Perda identificada:** registrada no controle de estoque com causa conhecida, como avaria, vencimento, deterioração, embalagem danificada ou produto sem condição de venda.
- **Perda não identificada:** somente a diferença a menor entre o estoque do sistema e o estoque físico apurada no inventário.

O indicador quebra/venda usa a quebra valorizada a custo no numerador e a venda bruta no denominador. Separar as duas evita olhar só para a quebra lançada e perder o que o inventário revela. A perda identificada ajuda a atacar processo, manuseio, validade, compra e exposição. A não identificada também importa porque infla o estoque sistêmico, cria estoque fantasma e distorce as leituras de ruptura de vendas e cobertura.

## Privacidade e dados

Os gráficos, percentuais e valores exibidos no site são **sintéticos e demonstrativos**. Eles servem para mostrar o método e a forma de leitura dos painéis, não resultados internos de nenhuma empresa.

Parâmetros operacionais exatos também não são publicados aqui. A página não usa formulário, cookies de rastreamento nem analytics, e o contato é feito pelo LinkedIn.

## Tecnologias e habilidades

- Power BI
- DAX
- Power Query
- Modelagem de dados
- Qualidade e tratamento de dados
- Visualização de dados
- SQL
- Excel
- Python
- IA aplicada a negócios e BI
- HTML, CSS e JavaScript para a apresentação do portfólio

Formação: Formação Executiva em Inteligência Artificial Aplicada a Negócios na ECA-USP (2026), Formação Python + IA para Desenvolvedores na Rocketseat (2025–2026), MBA em Gestão de Projetos na USP/Esalq (2021–2023), Data Science na Awari (2022–2023), Escola DNC (2022–2023) e Bacharelado em Ciência da Computação na UNESP (2016–2021).

## Estrutura

```text
.
├── index.html       # página pública do portfólio (PT/EN)
├── assets/          # imagem de compartilhamento e currículo em PDF
├── demo/            # pacote demonstrativo sintético (CSV, DAX e Power Query)
└── README.md        # este arquivo
```

O site é estático e publicado com GitHub Pages a partir da branch `main`.

## Contato

LinkedIn: https://www.linkedin.com/in/oericrocha
