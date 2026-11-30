import pb from '@/lib/pocketbase/client'

// Transaction record interface matching backend schema
export interface TransactionRecord {
  id?: string
  date: string
  type: 'entry' | 'exit'
  doctor?: string
  amount: number
  payment_method?: string
  category?: string
  description?: string
  patient?: string
  patient_source?: string
  entry_type?: string
  procedures?: string[]
  installments?: number
  card_fee_percent?: number
  card_fee_amount?: number
  net_amount?: number
  card_machine?: string
  is_recurring?: boolean
  nf_emitida?: boolean
  account_type?: 'PJ' | 'PF'
  created?: string
  expand?: {
    card_machine?: {
      name: string
    }
  }
}

export const getDailyTransactions = async () => {
  const start = new Date()
  start.setHours(0, 0, 0, 0)
  const end = new Date()
  end.setHours(23, 59, 59, 999)

  const filter = `date >= "${start.toISOString()}" && date <= "${end.toISOString()}"`
  const items = await pb.collection('transactions').getFullList<TransactionRecord>({
    filter,
    sort: '-created',
    expand: 'card_machine',
  })
  return { items }
}

export const getRecentTransactions = async (limit = 30) => {
  const filter = `type = 'entry' || (type = 'exit' && category = 'ESTORNO DE TAXA')`
  const result = await pb.collection('transactions').getList<TransactionRecord>(1, limit, {
    filter,
    sort: '-created',
  })
  return { items: result.items }
}

export const getTransactions = async () => {
  return pb
    .collection('transactions')
    .getFullList<TransactionRecord>({ sort: '-created', expand: 'card_machine' })
}

export interface PaginatedTransactions {
  items: TransactionRecord[]
  totalItems: number
  totalPages: number
  page: number
  perPage: number
}

export const getTransactionsPaginated = async (
  page: number,
  limit: number,
  options?: { filter?: string; sort?: string },
): Promise<PaginatedTransactions> => {
  const result = await pb.collection('transactions').getList<TransactionRecord>(page, limit, {
    filter: options?.filter,
    sort: options?.sort || '-created',
    expand: 'card_machine',
  })
  return {
    items: result.items,
    totalItems: result.totalItems,
    totalPages: result.totalPages,
    page: result.page,
    perPage: result.perPage,
  }
}

export const createTransaction = (data: Partial<TransactionRecord>) =>
  pb.collection('transactions').create<TransactionRecord>(data)

export const updateTransaction = (id: string, data: Partial<TransactionRecord>) =>
  pb.collection('transactions').update<TransactionRecord>(id, data)

export const deleteTransaction = (id: string) => pb.collection('transactions').delete(id)
