import { NavLink } from 'react-router'
import { Paths } from '../../routes/path'
import { cartIcon, logoutIcon, menuIcon, userIcon, userPhoto } from '../../utils'
import s from './user.module.scss'
import CustomBtn from '../UI/CustomBtn'
import { userStore } from '../../store/userStore'
const links = [
    {url: Paths.menu, name: 'Меню', icon: menuIcon},
    {url: Paths.cart, name: 'Корзина', icon: cartIcon},
    {url: Paths.profile, name: 'Профиль', icon: userIcon},
]

const User = () => {
    const {logout} = userStore()
    const logoutUser = ()=>{
        logout();
        localStorage.removeItem('access_token')
        localStorage.removeItem('refresh_token')
    }
  return (
    <div className={s.user}>
        <div className={s.user__info}>
            <img src={userPhoto} alt="" className={s.user__img} />
            <h2 className={s.user__name}>Антон Ларичев</h2>
            <p className={s.user__email}>alaricode@ya.ru</p>
        </div>
        <ul className={s.user__menu}>
            {
                links.map((elem)=>(
                    <li key={elem.url}>
                        <NavLink to={elem.url} className={s.user__link}>
                            <img src={elem.icon} alt="" />
                            {elem.name}
                            {
                                elem.url == Paths.cart ? <span className={s.user__count}>2</span> : '' 
                            }
                        </NavLink>
                    </li>
                ))
            }
        </ul>
        <CustomBtn onClick={logoutUser} text="Выйти" icon={logoutIcon} width={117}/>
    </div>
  )
}

export default User