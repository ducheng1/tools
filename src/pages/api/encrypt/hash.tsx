import { createHash } from 'node:crypto'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/api/encrypt/hash')({
  server: {
    handlers: {
      GET: ({ request }) => {
        const { searchParams } = new URL(request.url)
        return new Response(
          createHash('md5')
            .update(searchParams.get('text') || '')
            .digest('hex'),
        )
      },
    },
  },
})
