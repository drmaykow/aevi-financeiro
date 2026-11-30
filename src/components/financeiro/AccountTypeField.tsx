import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'

/**
 * Campo "Conta recebida" (PJ/PF), compartilhado pelos formulários de lançamento.
 * Regra: pagamento via CRÉDITO é sempre PJ — o botão PJ fica marcado e travado.
 */
export function AccountTypeField({
  value,
  paymentMethod,
  onChange,
  error,
  id = 'account-type-field',
}: {
  value?: 'PJ' | 'PF'
  paymentMethod?: string
  onChange: (value: 'PJ' | 'PF') => void
  error?: string
  id?: string
}) {
  const isCredit = paymentMethod === 'CARTÃO DE CRÉDITO'
  const effectiveValue: 'PJ' | 'PF' | undefined = isCredit ? 'PJ' : value

  return (
    <div>
      <Label
        htmlFor={id}
        className={cn('flex items-center gap-1', error ? 'text-destructive' : '')}
      >
        Conta recebida *
      </Label>
      <div id={id} className="grid grid-cols-2 gap-3 mt-1">
        {(['PJ', 'PF'] as const).map((acc) => {
          const selected = effectiveValue === acc
          const locked = isCredit && acc === 'PF'
          return (
            <Button
              key={acc}
              type="button"
              variant={selected ? 'default' : 'outline'}
              disabled={locked}
              aria-label={`Conta recebida: ${acc}`}
              className={cn(
                'h-12 rounded-xl font-bold',
                selected ? 'bg-primary text-white shadow-md' : 'bg-white',
                locked && 'opacity-50 cursor-not-allowed line-through',
              )}
              onClick={() => {
                if (!locked) onChange(acc)
              }}
            >
              {acc}
            </Button>
          )
        })}
      </div>
      {isCredit && (
        <p className="text-xs text-muted-foreground mt-1">Crédito sempre entra na conta PJ</p>
      )}
      {error && <p className="text-xs text-destructive mt-1">{error}</p>}
    </div>
  )
}
