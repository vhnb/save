import Button from "../Button"
import { useSession } from "next-auth/react"
import { signOut } from "next-auth/react"
import { TbSettings2 } from "react-icons/tb"

export default function Header() {
    const { data } = useSession()

    return (
        <header className="w-full flex items-center justify-center flex-row h-[50px] sticky top-0 bg-[#020202] z-999">
            <div className="w-[90%] max-w-[650px] flex flex-row items-center justify-between">
                <h1 className="text-[20px] text-[#FF9A3C] font-medium cursor-pointer" onClick={() => window.location.href = '/'}>Save</h1>
                <div className="flex flex-row gap-[12px]">
                    {!data ?
                        <Button hasHref variant="outline" text="Entrar" isIconButton={false} href="/login" />
                        :
                        <Button hasHref={false} variant="outline" text="Sair" isIconButton={false} onClick={() => signOut({ callbackUrl: '/login' })}/>
                    }
                    {data && <Button href="/dashboard" hasHref variant="outline" icon={<TbSettings2 />} />}
                </div>
            </div>
        </header>
    )
}