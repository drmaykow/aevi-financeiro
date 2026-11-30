// Adiciona campo account_type (select PJ/PF) à coleção transactions.
// Regra de negócio: recebimentos via CRÉDITO são sempre PJ; PIX/DINHEIRO podem ser PJ ou PF.
// Campo opcional no banco: lançamentos antigos permanecem sem essa informação.
migrate(
  (app) => {
    const col = app.findCollectionByNameOrId('transactions')
    if (!col.fields.getByName('account_type')) {
      col.fields.add(
        new SelectField({
          name: 'account_type',
          values: ['PJ', 'PF'],
          maxSelect: 1,
          required: false,
        }),
      )
      app.save(col)
    }
  },
  (app) => {
    const col = app.findCollectionByNameOrId('transactions')
    const field = col.fields.getByName('account_type')
    if (field) {
      col.fields.removeByName('account_type')
      app.save(col)
    }
  },
)
