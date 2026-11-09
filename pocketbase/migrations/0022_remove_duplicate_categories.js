migrate(
  (app) => {
    const col = app.findCollectionByNameOrId('transactions')
    const field = col.fields.getByName('category')
    if (!field) return

    // Remove apenas as categorias duplicadas/obsoletas com ZERO registros.
    // 'Aluguel'   -> duplicata de 'ALUGUEL'  (29 registros usam a caixa alta)
    // 'Outros'    -> duplicata de 'OUTRO'    (3 registros usam a caixa alta)
    // 'Suprimentos' -> substituída por 'MATERIAL E INSUMO'
    // Mantidas de proposito: 'Consulta', 'Procedimento', 'Exame' e
    // 'Folha de Pagamento' (nenhuma e duplicata; sao conceitos de outra versao).
    const remover = ['Aluguel', 'Outros', 'Suprimentos']
    const atuais = field.values || []
    field.values = atuais.filter((v) => !remover.includes(v))

    app.save(col)
  },
  (app) => {
    // Reverte: devolve as tres categorias ao final da lista.
    const col = app.findCollectionByNameOrId('transactions')
    const field = col.fields.getByName('category')
    if (!field) return

    const atuais = field.values || []
    for (const v of ['Aluguel', 'Outros', 'Suprimentos']) {
      if (!atuais.includes(v)) atuais.push(v)
    }
    field.values = atuais

    app.save(col)
  },
)
