import { ChangeEvent } from "react"

interface InputProps {
    placeholder?: string,
    type?: string,
    value?: string,
    onChange?: (e: ChangeEvent<HTMLInputElement>) => void,
    className?: string,
    isRequired?: boolean,
    isDisabled?: boolean,
    maxLength?: number
}

export default function Input({ placeholder, type, value, onChange, className, isRequired, isDisabled, maxLength }: InputProps) {
    return (
        <input className={`h-[30px] p-[4px] text-[14px] outline-none border duration-[0.2s] border-[#131313f3] focus:border-[#333333f3] bg-[#0202028a] ${className}`} type={type} value={value} placeholder={placeholder} onChange={onChange} required={isRequired} disabled={isDisabled} maxLength={maxLength}/>
    )
}