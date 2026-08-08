import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { auth, db } from './app'
import { COLLECTIONS } from './collections'
import type { AppUser, UserRole } from '@/types/models'

export interface RegisterPayload {
  name: string
  email: string
  password: string
  phone: string
}

async function readProfile(user: User): Promise<AppUser> {
  const snapshot = await getDoc(doc(db, COLLECTIONS.users, user.uid))

  if (!snapshot.exists()) {
    throw new Error(
      `Signed in as ${user.email ?? user.uid} but no profile document exists in "users". ` +
        'Run `npm run seed` or register the account again.',
    )
  }

  const data = snapshot.data() as Omit<AppUser, 'uid'>

  return { uid: user.uid, ...data }
}

export async function register(payload: RegisterPayload): Promise<AppUser> {
  const credential = await createUserWithEmailAndPassword(auth, payload.email, payload.password)

  await updateProfile(credential.user, { displayName: payload.name })

  const profile: Omit<AppUser, 'uid'> & { createdAt: number } = {
    name: payload.name,
    email: payload.email,
    phone: payload.phone,
    role: 'customer',
    createdAt: Date.now(),
  }

  await setDoc(doc(db, COLLECTIONS.users, credential.user.uid), profile)

  return { uid: credential.user.uid, ...profile }
}

export async function login(email: string, password: string): Promise<AppUser> {
  const credential = await signInWithEmailAndPassword(auth, email, password)
  return readProfile(credential.user)
}

/**
 * Signs in and rejects when the account is not allowed to use the target area,
 * so a customer cannot reach the admin panel and a vendor login stays explicit.
 */
export async function loginWithRole(
  email: string,
  password: string,
  role: UserRole,
): Promise<AppUser> {
  const profile = await login(email, password)

  if (profile.role !== role) {
    await signOut(auth)
    throw new Error(
      `This account is registered as "${profile.role}" and cannot sign in here. ` +
        `Use an account with the "${role}" role.`,
    )
  }

  return profile
}

export async function logout(): Promise<void> {
  await signOut(auth)
}

/**
 * Resolves the persisted session on application start. Profile lookup failures
 * are handed to onError instead of becoming an unhandled rejection.
 */
export function observeSession(
  onUser: (user: AppUser | null) => void,
  onError: (error: unknown) => void,
): () => void {
  return onAuthStateChanged(auth, (user) => {
    if (!user) {
      onUser(null)
      return
    }

    readProfile(user).then(onUser, onError)
  })
}
