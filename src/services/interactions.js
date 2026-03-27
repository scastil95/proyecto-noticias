import {
    collection,
    addDoc,
    getDocs,
    query,
    orderBy,
    serverTimestamp,
    doc,
    getDoc,
    limit
} from 'firebase/firestore'
import { auth, db } from '../firebase/firebase'

export const addComment = async ({ noticiaId, comentario }) => {
    const user = auth.currentUser

    if (!user) {
        throw new Error('Debes iniciar sesión para comentar.')
    }

    const userRef = doc(db, 'usuarios', user.uid)
    const userSnap = await getDoc(userRef)

    const nombreUsuario = userSnap.exists()
        ? userSnap.data().nombre
        : user.email

    await addDoc(collection(db, 'noticias', noticiaId, 'comentarios'), {
        uid: user.uid,
        nombreUsuario,
        comentario,
        fecha: serverTimestamp()
    })
}

export const getCommentsByNewsId = async (noticiaId) => {
    const q = query(
        collection(db, 'noticias', noticiaId, 'comentarios'),
        orderBy('fecha', 'desc')
    )

    const snapshot = await getDocs(q)

    return snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
    }))
}

export const saveViewedNews = async ({ noticiaId, titulo }) => {
    const user = auth.currentUser
    if (!user) return

    await addDoc(collection(db, 'vistasUsuarios', user.uid, 'historial'), {
        noticiaId,
        titulo,
        fechaVista: serverTimestamp()
    })
}

export const getViewedNews = async () => {
    const user = auth.currentUser

    if (!user) {
        throw new Error('Debes iniciar sesión.')
    }

    const q = query(
        collection(db, 'vistasUsuarios', user.uid, 'historial'),
        orderBy('fechaVista', 'desc'),
        limit(10)
    )

    const snapshot = await getDocs(q)

    return snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
    }))
}