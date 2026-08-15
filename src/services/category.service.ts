import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  setDoc,
  where,
} from "firebase/firestore";
import { db } from "../firebase/firebase";
import { categorySchema, type Category } from "../schemas/category.schema";

export const categoryService = {
  async getByUid(uid: string): Promise<Category[]> {
    const categoriesCollection = collection(db, "categories");
    const q = query(categoriesCollection, where("uid", "==", uid));
    const snapshot = await getDocs(q);

    return snapshot.docs.map((doc) =>
      categorySchema.parse({ id: doc.id, ...doc.data() })
    );
  },

  async create(name: string, uid: string): Promise<Category> {
    const newCategoryRef = doc(collection(db, "categories"));
    const category = categorySchema.parse({
      id: newCategoryRef.id,
      name: name.toLowerCase(),
      uid,
    });

    await setDoc(newCategoryRef, category);
    return category;
  },

  async update(id: string, name: string, uid: string): Promise<Category> {
    const category = categorySchema.parse({
      id,
      name: name.toLowerCase(),
      uid,
    });

    await setDoc(doc(db, "categories", id), category, { merge: true });
    return category;
  },

  async remove(id: string): Promise<void> {
    await deleteDoc(doc(db, "categories", id));
  },
};
