import Input from "@/components/Input"
import Button from "@/components/Button"
import { signIn } from "next-auth/react"
import { SyntheticEvent } from "react"
import { useState } from "react"
import { useNotificationLogin } from "@/hooks/useNotificationLogin"
import NotificationLogin from "@/components/NotificationLogin"

export default function Login() {
    const [email, setEmail] = useState("")
    const [code, setCode] = useState("")
    const [open, setOpen] = useState(false)
    const [loading, setLoading] = useState(false)
    const { notificationLogin, showNotificationLogin } = useNotificationLogin()

    async function sendCode(e: SyntheticEvent) {
        e.preventDefault()
        setLoading(true)

        const res = await fetch('/api/code', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email })
        })

        if (res.ok) {
            setOpen(true)
            showNotificationLogin("success")
        } else {
            showNotificationLogin("error")
        }

        setLoading(false)
    }

    async function handleLogin() {
        const res = await signIn('credentials', { email, code, redirect: false })

        if (res?.error) {
            console.log(res.error)
            showNotificationLogin("error")
        } else {
            window.location.href = '/dashboard'
        }
    }

    return (
        <main className="flex items-center justify-center min-h-[calc(100vh-50px)]">
            <div className="flex items-center justify-center w-[90%] max-w-[650px] z-[0] flex-col gap-[12px] z-999">
                <form onSubmit={open ? (e) => { e.preventDefault(); handleLogin() } : sendCode} className="w-[340px] flex flex-col items-start justify-center">
                    <div className="w-full flex flex-row items-center justify-between">
                        <h1 className="font-medium text-[20px] leading-none mb-[12px]">Acessar plataforma</h1>
                        <NotificationLogin type={notificationLogin.type} visible={notificationLogin.visible} />
                    </div>
                    <div className="w-full">
                        <p className="text-[11px] text-[#b3b3b3] mb-[2px]">E-mail</p>
                        <Input className="w-full mb-[12px]" placeholder="seuemail@email.com" value={email} onChange={(e) => setEmail(e.target.value)} isRequired={true} isDisabled={open} />
                    </div>
                    {open ? (
                        <>
                            <div className="w-full">
                                <p className="text-[11px] text-[#b3b3b3] mb-[2px]">Código enviado</p>
                                <Input className="w-full mb-[12px]" placeholder="1234" type="text" maxLength={4} value={code} onChange={(e) => setCode(e.target.value)} isRequired={true} />
                            </div>
                            <div className="flex flex-row gap-[12px] w-full">
                                <Button onClick={() => { setOpen(false), setCode("") }} text="Cancelar" variant="outline" isIconButton={false} className="w-full" />
                                <Button type="submit" text="Entrar" variant="default" isIconButton={false} className="w-full" />
                            </div>
                        </>
                    ) :
                        <Button isDisabled={loading === true} type="submit" text={loading === true ? "Carregando..." : "Enviar código"} variant="default" isIconButton={false} className={`w-full`} />
                    }
                </form>
            </div>
        </main>
    )

}