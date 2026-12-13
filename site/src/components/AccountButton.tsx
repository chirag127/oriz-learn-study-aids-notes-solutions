/*
 * AccountButton — header Clerk island. Signed-out: a quiet "Sign in" pill.
 * Signed-in: the Clerk UserButton. PUBLIC content is never gated by this; it
 * only unlocks the personal shelf (Firestore). Renders nothing without a key.
 */
import { Button } from '@chirag127/oriz-shell/ui/button'
import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/clerk-react'
import { withClerk } from './clerk'

export default function AccountButton() {
  return withClerk(
    <span className="inline-flex items-center">
      <SignedOut>
        <SignInButton mode="modal">
          <Button type="button" variant="outline" size="sm">
            Sign in
          </Button>
        </SignInButton>
      </SignedOut>
      <SignedIn>
        <UserButton appearance={{ elements: { avatarBox: { width: 30, height: 30 } } }} />
      </SignedIn>
    </span>,
  )
}
