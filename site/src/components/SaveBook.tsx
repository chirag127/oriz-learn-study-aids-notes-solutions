/*
 * SaveBook — book-page Clerk+Firestore island. PUBLIC download is never gated
 * (the download button is plain Astro HTML). This only adds an optional
 * "Save to my shelf" for signed-in readers, persisted to Firestore keyed by
 * Clerk user id. Signed-out → a prompt to sign in. No key → renders nothing.
 */

import { Button } from '@chirag127/oriz-shell/ui/button'
import { SignedIn, SignedOut, SignInButton, useUser } from '@clerk/clerk-react'
import { useEffect, useState } from 'react'
import { loadShelf, saveShelf } from '~/lib/firebase'
import { withClerk } from './clerk'

function SaveInner({ bookKey }: { bookKey: string }) {
  const { user } = useUser()
  const [saved, setSaved] = useState<string[]>([])
  const [busy, setBusy] = useState(false)
  const on = saved.includes(bookKey)

  useEffect(() => {
    if (!user) return
    loadShelf(user.id)
      .then(setSaved)
      .catch(() => {})
  }, [user])

  async function toggle() {
    if (!user || busy) return
    setBusy(true)
    const next = on ? saved.filter((k) => k !== bookKey) : [...saved, bookKey]
    setSaved(next)
    try {
      await saveShelf(user.id, next)
    } catch {
      setSaved(saved)
    }
    setBusy(false)
  }

  return (
    <Button
      type="button"
      variant={on ? 'default' : 'outline'}
      onClick={toggle}
      disabled={busy}
      aria-pressed={on}
    >
      {on ? 'On your shelf' : 'Save to my shelf'}
    </Button>
  )
}

export default function SaveBook({ bookKey }: { bookKey: string }) {
  return withClerk(
    <div className="inline-flex">
      <SignedIn>
        <SaveInner bookKey={bookKey} />
      </SignedIn>
      <SignedOut>
        <SignInButton mode="modal">
          <Button type="button" variant="outline">
            Sign in to save this book
          </Button>
        </SignInButton>
      </SignedOut>
    </div>,
  )
}
