import { LucideCheck, LucideCopy, LucideX } from 'lucide-react'
import { toast } from 'sonner'
import { useClipboard } from '#/hooks/use-clipboard'
import { Button } from '../ui/button'

export function CopyButton({ value }: { value: string }) {
  const { copied, copy, error } = useClipboard()

  async function handleCopy() {
    await copy(value)
    toast.success('Copied to clipboard')
  }

  return (
    <Button variant="ghost" size="icon" onClick={handleCopy}>
      {copied ? error ? <LucideX /> : <LucideCheck /> : <LucideCopy />}
    </Button>
  )
}
