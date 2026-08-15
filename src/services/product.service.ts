import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  setDoc,
  where,
} from "firebase/firestore";
import { db } from "../firebase/firebase";
import { storageService } from "./storage.service";
import {
  productSchema,
  type Product,
  type ProductFormValues,
} from "../schemas/product.schema";

export const productService = {
  async getByUid(uid: string): Promise<Product[]> {
    const productsCollection = collection(db, "products");
    const q = query(productsCollection, where("uid", "==", uid));
    const snapshot = await getDocs(q);

    return snapshot.docs.map((doc) =>
      productSchema.parse({ id: doc.id, ...doc.data() })
    );
  },

  async create(
    data: ProductFormValues,
    uid: string,
    file: File | null
  ): Promise<Product> {
    let imageUrl = "";

    if (file) {
      try {
        imageUrl = await storageService.uploadFile(
          uid,
          "products",
          file.name,
          file
        );
      } catch (error) {
        console.warn(
          "Image upload failed, creating product without image:",
          error
        );
      }
    }

    const newProductRef = doc(collection(db, "products"));
    const product = productSchema.parse({
      ...data,
      id: newProductRef.id,
      uid,
      image: imageUrl,
    });

    await setDoc(newProductRef, product);
    return product;
  },

  async update(
    id: string,
    data: ProductFormValues,
    uid: string,
    file: File | null
  ): Promise<Product> {
    const productRef = doc(db, "products", id);
    const productSnap = await getDoc(productRef);
    const currentImageUrl = productSnap.exists()
      ? productSnap.data().image
      : null;

    let imageUrl = currentImageUrl;

    if (file) {
      try {
        imageUrl = await storageService.uploadFile(
          uid,
          "products",
          file.name,
          file
        );
        await storageService.deleteFileByUrl(currentImageUrl);
      } catch (error) {
        console.warn("Image upload failed, keeping current image:", error);
      }
    }

    const product = productSchema.parse({
      ...data,
      id,
      uid,
      image: imageUrl,
    });

    await setDoc(productRef, product, { merge: true });
    return product;
  },

  async remove(id: string, imageUrl: string): Promise<void> {
    await deleteDoc(doc(db, "products", id));
    await storageService.deleteFileByUrl(imageUrl);
  },
};
