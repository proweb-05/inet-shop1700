import type { FC, ReactNode } from "react"
import { logoIcon } from "../utils"

interface IAuthLayotProps {
    children: ReactNode
}

const AuthLayot: FC<IAuthLayotProps> = ({children}) => {
  return (
    <div className="wrapper">
        <div className="wrapper__login">
            <img src={logoIcon} alt="" className="wrapper__img" />
        </div>
        <div className="wrapper__form">{children}</div>
    </div>
  )
}

export default AuthLayot