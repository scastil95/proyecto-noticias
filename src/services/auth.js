import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged
} from 'firebase/auth'

import { doc, setDoc, serverTimestamp } from 'firebase/firestore'
import { auth, db } from '../firebase/firebase'

export const registerUser = async ({ nombre, email, password }) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password)
    const user = userCredential.user

    await setDoc(doc(db, 'usuarios', user.uid), {
        nombre,
        email,
        fechaRegistro: serverTimestamp(),
        rol: 'usuario'
    })

    return user
}

export const loginUser = async ({ email, password }) => {
    const userCredential = await signInWithEmailAndPassword(auth, email, password)
    return userCredential.user
}

export const logoutUser = async () => {
    await signOut(auth)
}

export const observeAuth = (callback) => {
    return onAuthStateChanged(auth, callback)
}

export const getCurrentUser = () => {
    return new Promise((resolve, reject) => {
        const unsubscribe = onAuthStateChanged(
            auth,
            (user) => {
                unsubscribe()
                resolve(user)
            },
            reject
        )
    })
}