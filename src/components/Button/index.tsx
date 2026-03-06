import { ReactNode } from "react"
import { useRouter } from "next/router"

interface ButtonProps {
    text?: string,
    variant: "default" | "outline",
    isIconButton?: boolean
    icon?: ReactNode,
    href?: string,
    className?: string,
    hasHref?: boolean
    onClick?: () => void,
    type?: "submit" | "reset" | "button",
    isDisabled?: boolean
}

export default function Button({ text, variant, isIconButton, icon, href, className, onClick, hasHref, type, isDisabled }: ButtonProps) {
    const router = useRouter()

    function handleClick() {
        if (hasHref && href) {
            router.push(href)
        } else if (onClick) {
            onClick()
        }
    }

    return (
        <>
            {isIconButton === false ? (
                <button disabled={isDisabled} onClick={handleClick} type={type} className={`flex items-center justify-center px-[16px] text-[13px] h-[30px] font-medium duration-[0.2s] cursor-pointer ${variant === 'default' ? 'bg-[#fff] text-[#020202] hover:bg-[#c9c9c9]' : 'bg-[#0202028a] text-[#e7e7e7] border border-[#131313f3] hover:bg-[#ffffff10] hover:text-[#fff]'} ${isDisabled ? variant === 'default' ? '!bg-[#c9c9c9] cursor-default' : '!bg-[#ffffff10] cursor-default' : ''} ${className}`}>{text}</button>
            ) : (
                <button disabled={isDisabled} onClick={handleClick} className={`flex items-center justify-center text-[15px] h-[30px] w-[30px] font-medium duration-[0.2s] cursor-pointer ${variant === 'default' ? 'bg-[#fff] text-[#020202] hover:bg-[#c9c9c9]' : 'bg-[#0202028a] text-[#e7e7e7] border border-[#131313f3] hover:bg-[#ffffff10] hover:text-[#fff]'} ${isDisabled ? '!bg-[#c9c9c9] cursor-default' : ''} ${className}`}>{icon}</button>
            )}
        </>
    )
}