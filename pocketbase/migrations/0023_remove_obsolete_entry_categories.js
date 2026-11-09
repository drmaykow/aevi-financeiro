migrate(
  (app) => {
    const col = app.findCollectionByNameOrId('transactions')
    const field = col.fields.getByName('category')
    if (!field) return

    // Remove categorias obsoletas com ZERO registros em toda a base.
    // 'Consulta' | 'Procedimento' | 'Exame' pertenciam a uma versao anterior do app:
    // a classificacao do atendimento migrou para o campo 'entry_type'
    // (CONSULTA/PROCEDIMENTO | TAXA DE AGENDAMENTO) e o procedimento especifico
    // vive no campo 'procedures'. As tres nunca foram usadas (743 entradas, 0 registros).
    const remover = ['Consulta', 'Procedimento', 'Exame']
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
    for (const v of ['Consulta', 'Procedimento', 'Exame']) {
      if (!atuais.includes(v)) atuais.push(v)
    }
    field.values = atuais

    app.save(col)
  },
)
