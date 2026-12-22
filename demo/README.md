# Pacote demonstrativo Power BI — varejo alimentar

Material sintético para reproduzir a lógica dos quatro acompanhamentos apresentados no portfólio de Eric Rocha:

1. Vendas e margem
2. Ruptura de estoque zero × ruptura de vendas
3. Cobertura de estoque
4. Quebras: perda identificada × perda não identificada

> Todos os produtos, lojas, valores e quantidades são fictícios. Nenhum dado interno de empresa e nenhum parâmetro operacional real estão neste pacote.

## Conteúdo

```text
demo/
├── dados/
│   ├── dim_calendario.csv
│   ├── dim_loja.csv
│   ├── dim_produto.csv
│   ├── fato_vendas.csv
│   ├── fato_estoque.csv
│   ├── fato_quebras_identificadas.csv
│   └── fato_inventario.csv
├── medidas.dax
├── power-query.pq
└── README.md
```

## Modelo sugerido

Modelo estrela simples:

- `dim_calendario[data]` → `fato_vendas[data]`
- `dim_loja[loja_id]` → fatos por loja
- `dim_produto[produto_id]` → fatos por produto

Marque `dim_calendario` como tabela de datas. Evite relacionamentos bidirecionais sem necessidade.

## Como montar no Power BI Desktop

1. Importe os CSVs da pasta `dados`.
2. Confira tipos: datas como data, IDs como número inteiro/texto consistente, valores como decimal.
3. Crie os relacionamentos acima.
4. Crie uma tabela de parâmetros demonstrativa, por exemplo `Parametros`, com:
   - `Limite dias sem venda - curva A`
   - `Limite dias sem venda - curva B`
   - `Limite dias sem venda - curva C`
   - `Janela móvel cobertura (dias)`
   
   Os valores são escolha de quem reproduz o exercício; não representam parâmetros reais de operação.
5. Copie as medidas de `medidas.dax`, ajustando nomes de tabelas/colunas se necessário.
6. Monte páginas separadas para vendas/margem, ruptura, cobertura e quebras.

## Regras demonstradas

### Vendas e margem

Receita, custo, margem bruta e margem percentual, com comparação por período, loja, categoria e produto.

### Ruptura de estoque zero

Item ativo com saldo igual a zero. Pede leitura de abastecimento.

### Ruptura de vendas

Item ativo com saldo positivo e dias sem venda acima de um limite demonstrativo conforme a curva. Produtos com estoque zero ficam fora dessa base. Pede investigação na loja antes de comprar mais.

### Cobertura de estoque

```text
cobertura em dias = estoque disponível ÷ venda média diária
```

A venda média diária usa uma janela móvel parametrizada. Cobertura curta antecipa falta; cobertura longa pode indicar excesso e capital parado.

### Quebras

- **Perda identificada:** quebra registrada com motivo conhecido, como avaria, vencimento, deterioração ou embalagem danificada.
- **Perda não identificada:** somente a diferença a menor entre estoque do sistema e estoque físico apurada no inventário.

O indicador quebra/venda usa a quebra valorizada a custo no numerador e a venda bruta no denominador. Separar as duas evita olhar só para a quebra lançada e perder o que o inventário revela. A diferença de inventário também ajuda a explicar estoque fantasma, que distorce ruptura de vendas e cobertura.

## Observação

Este pacote demonstra método de modelagem e cálculo. Ele não é um arquivo PBIX pronto nem reproduz telas internas de nenhuma empresa.
