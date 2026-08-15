import {
  deleteObject,
  getDownloadURL,
  ref,
  uploadBytes,
} from "firebase/storage";
import { storage } from "../firebase/firebase";

type StorageFolder = "products" | "invoices";

export const storageService = {
  async createUserFolder(uid: string): Promise<void> {
    const folderRef = ref(storage, `${uid}/`);
    const dummyFile = new Blob(["dummy content"], { type: "text/plain" });
    await uploadBytes(ref(folderRef, "placeholder.txt"), dummyFile);
  },

  async uploadFile(
    uid: string,
    folder: StorageFolder,
    fileName: string,
    file: Blob
  ): Promise<string> {
    const fileRef = ref(storage, `${uid}/${folder}/${fileName}`);
    await uploadBytes(fileRef, file);
    return getDownloadURL(fileRef);
  },

  async deleteFileByUrl(url: string | null | undefined): Promise<void> {
    if (!url) return;
    await deleteObject(ref(storage, url));
  },
};
