import { createFileRoute } from '@tanstack/react-router'
import { debounce } from 'es-toolkit/function'
import { useState } from 'react'
import { CopyButton } from '#/components/common/CopyButton'
import { Card, CardContent } from '#/components/ui/card'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '#/components/ui/input-group'
import { Textarea } from '#/components/ui/textarea'
import { m } from '#/paraglide/messages'

export const Route = createFileRoute('/{-$locale}/encrypt/hash')({
  component: Hash,
})

function Hash() {
  const [result, setResult] = useState({
    md5: '',
  })

  async function onChange(value: string) {
    setResult({ md5: await md5(value) })
  }

  const debouncedOnChange = debounce(onChange, 300)

  async function md5(value: string) {
    const res = await fetch(`/api/encrypt/hash?text=${value}`)
    return await res.text()
  }

  return (
    <div className="container mx-auto">
      <h1 className="page-title">{m.menu_encrypt_hash()}</h1>
      <h2></h2>
      <Card className="mt-6">
        <CardContent>
          <Textarea
            placeholder={m.placeholder_input()}
            onChange={(e) => debouncedOnChange(e.target.value)}
          />
          {/* result */}
          <div className="mt-4">
            <InputGroup>
              <InputGroupAddon>MD5</InputGroupAddon>
              <InputGroupInput value={result.md5} readOnly />
              <InputGroupAddon align="inline-end">
                <CopyButton value={result.md5} />
              </InputGroupAddon>
            </InputGroup>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
