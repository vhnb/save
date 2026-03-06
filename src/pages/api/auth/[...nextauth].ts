import NextAuth from "next-auth/next";
import CredentialsProvider from "next-auth/providers/credentials";
import { db } from "@/services/firebaseConnection";
import { deleteDoc, doc, getDoc, setDoc } from "firebase/firestore";
import { NextAuthOptions } from "next-auth";

export const authOptions: NextAuthOptions = {
    debug: true,
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                name: { label: "Name", type: "name" },
                email: { label: "Email", type: "email" },
                code: { label: "Code", type: "text" }
            },
            async authorize(credentials) {
                if (!credentials || !credentials.email || !credentials.code) {
                    throw new Error("Missing email or code.")
                }

                const authCodeSnap = await getDoc(doc(db, 'authCodes', credentials.email))

                if (!authCodeSnap.exists()) {
                    throw new Error("Invalid or expired code")
                }

                const { code, createdAt } = authCodeSnap.data()

                if (code !== credentials.code || Date.now() - createdAt > 300000) {
                    throw new Error("Invalid or expired code");
                }

                const userRef = doc(db, 'users', credentials.email)
                const userSnap = await getDoc(doc(db, 'users', credentials.email))

                if (!userSnap.exists()) {
                    await setDoc(userRef, {
                        name: credentials.email.split('@')[0],
                        email: credentials.email,
                        createdAt: Date.now()
                    })
                }

                await deleteDoc(doc(db, 'authCodes', credentials.email))

                return {
                    id: credentials.email,
                    email: credentials.email,
                    name: credentials.email.split('@')[0]
                }
            }
        })
    ],
    pages: {
        signIn: '/login',
    },
    session: {
        strategy: "jwt",
        maxAge: 30 * 24 * 60 * 60
    },
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.email = user.email
                token.id = user.id
                token.name = user.name
            }

            return token
        },

        async session({ session, token }) {
            if (token && session.user) {
                session.user.email = token.email as string,
                session.user.name = token.name
            }

            return session
        }
    },
    secret: process.env.JWT_SECRET as string
}

export default NextAuth(authOptions)