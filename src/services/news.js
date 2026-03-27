import {
    collection,
    addDoc,
    getDocs,
    query,
    orderBy,
    where,
    serverTimestamp,
    doc,
    getDoc
} from 'firebase/firestore'
import { auth, db } from '../firebase/firebase'

export const createNews = async ({ titulo, categoria, resumen, contenido, imagen }) => {
    const user = auth.currentUser

    if (!user) {
        throw new Error('Debes iniciar sesión para publicar.')
    }

    const userRef = doc(db, 'usuarios', user.uid)
    const userSnap = await getDoc(userRef)

    const autorNombre = userSnap.exists()
        ? userSnap.data().nombre
        : user.email

    const docRef = await addDoc(collection(db, 'noticias'), {
        titulo,
        categoria,
        resumen,
        contenido,
        imagen,
        autorId: user.uid,
        autorNombre,
        fechaCreacion: serverTimestamp()
    })

    return docRef.id
}

export const getNews = async (categoria = 'Todas') => {
    let q

    if (categoria === 'Todas') {
        q = query(
            collection(db, 'noticias'),
            orderBy('fechaCreacion', 'desc')
        )
    } else {
        q = query(
            collection(db, 'noticias'),
            where('categoria', '==', categoria),
            orderBy('fechaCreacion', 'desc')
        )
    }

    const snapshot = await getDocs(q)

    return snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
    }))
}