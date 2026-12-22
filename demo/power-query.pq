// Exemplos de Power Query (M) para tratar os CSVs demonstrativos.
// Ajuste o caminho da pasta antes de usar.

let
    Fonte = Csv.Document(
        File.Contents("C:\portfolio-power-bi\demo\dados\fato_vendas.csv"),
        [Delimiter = ",", Encoding = 65001, QuoteStyle = QuoteStyle.None]
    ),
    Cabecalhos = Table.PromoteHeaders(Fonte, [PromoteAllScalars = true]),
    Tipos = Table.TransformColumnTypes(
        Cabecalhos,
        {
            {"data", type date},
            {"loja_id", Int64.Type},
            {"produto_id", Int64.Type},
            {"quantidade", Int64.Type},
            {"receita", type number},
            {"custo", type number},
            {"margem_bruta", type number}
        }
    ),
    SemDuplicados = Table.Distinct(Tipos),
    Conferido = Table.SelectRows(SemDuplicados, each [quantidade] >= 0)
in
    Conferido

// Para fato_estoque, confira saldos negativos e itens ativos sem última venda.
// Para fato_inventario, a perda não identificada é somente a diferença a menor
// entre estoque_sistema e estoque_fisico apurada no inventário.
