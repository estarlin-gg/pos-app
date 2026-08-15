import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  User,
} from "firebase/auth";
import { auth } from "../firebase/firebase";
import { storageService } from "./storage.service";
import { getFirebaseErrorMessage } from "../utils/errorMessages";
import { credentialsSchema, type Credentials } from "../schemas/auth.schema";

export const authService = {
  onAuthStateChanged(callback: (user: User | null) => void) {
    return onAuthStateChanged(auth, callback);
  },

  async register({ email, password }: Credentials): Promise<void> {
    const credentials = credentialsSchema.parse({ email, password });

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        credentials.email,
        credentials.password
      );

      const uid = userCredential.user?.uid;
      if (uid) {
        await storageService.createUserFolder(uid);
      }
    } catch (error) {
      throw new Error(getFirebaseErrorMessage(error));
    }
  },

  async login({ email, password }: Credentials): Promise<void> {
    const credentials = credentialsSchema.parse({ email, password });

    try {
      await signInWithEmailAndPassword(auth, credentials.email, credentials.password);
    } catch (error) {
      throw new Error(getFirebaseErrorMessage(error));
    }
  },

  async logout(): Promise<void> {
    await signOut(auth);
  },
};
