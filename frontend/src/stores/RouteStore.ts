import RouteModel from '../models/RouteModel'
import { observable, action, makeObservable, reaction } from 'mobx'

// Conponents
import Home from '../components/pages/home/Home'
import Catalog from '../components/pages/catalog/Catalog'
import Delivery from '../components/pages/delivery/Delivery'
import Recall from '../components/pages/recall/Recall'
import Constructor from '../components/pages/constructor/Constructor'
import Certificates from '../components/pages/certificates/Certificates'
import SignIn from '../components/pages/signin/SignIn'
import SignUp from '../components/pages/signup/SignUp'
import Sections from '../components/pages/sections/Sections'
import Account from '../components/pages/account/Account'
import Adminpanel from '../components/pages/adminpanel/Adminpanel'
import Favorite from '../components/pages/favorite/Favorite'
import Item from '../components/pages/item/Item'


// Stores
import UserStore from './UserStore'
// import CartStore from './CartStore'

// History
// import history from '../history'
import { myHistory } from "../utils/history"
import { useLocation, useNavigate } from "react-router-dom"
import Basket from '../components/pages/basket/Basket'
import NotFound from '../components/pages/notfound/NotFound'



class RouteStore {

    // Домашняя +
    // Каталог +
    // Детальный товар +
    // Доставка +
    // Отзывы +
    // Конструктор +
    // Сертификаты +
    // Вход + 
    // Регистрация -
    // Разрезы + 
    // Личный кабинет +
    // Админка adminpanel +
    // Лайки +
    // Корзина + (сделать отдельной страницей? или модальным окном)

    // Контакты -
    // Как заказать - 

    // Список моделей роутов для гостя
    private anonymousRoutes: Array<RouteModel> = [
        { visible: false, path: '/', name: 'Тортодел', Component: Home },
        { visible: true, path: '/catalog', name: 'Каталог', Component: Catalog },
        { visible: true, path: '/delivery', name: 'Доставка ', Component: Delivery },
        { visible: true, path: '/recall', name: 'Отзывы', Component: Recall },
        { visible: true, path: '/constructor', name: 'Конструктор', Component: Constructor },
        { visible: true, path: '/certificates', name: 'Сертификаты', Component: Certificates },
        { visible: true, path: '/sections', name: 'Разрезы', Component: Sections },
        { visible: false, path: '/signin', name: 'Вход', Component: SignIn },
        { visible: false, path: '/signup', name: 'Регистрация', Component: SignUp },
        { visible: false, path: '/favorite', name: 'Лайки', Component: Favorite },
        { visible: false, path: '/basket', name: 'Корзина', Component: Basket },
        { visible: false, path: '*', name: 'Error page', Component: NotFound },
        { visible: false, path: '/catalog/item', name: 'Товар', Component: Item },
    ]

    // Список моделей роутов для аунтентифицированного пользователя с ролью юзер
    private loggedRoutes: Array<RouteModel> = [
        { visible: false, path: '/', name: 'Домашняя', Component: Home },
        { visible: true, path: '/catalog', name: 'Каталог', Component: Catalog },
        { visible: true, path: '/delivery', name: 'Доставка ', Component: Delivery },
        { visible: true, path: '/recall', name: 'Отзывы', Component: Recall },
        { visible: true, path: '/constructor', name: 'Конструктор', Component: Constructor },
        { visible: true, path: '/certificates', name: 'Сертификаты', Component: Certificates },
        { visible: true, path: '/sections', name: 'Разрезы', Component: Sections },
        { visible: false, path: '/signin', name: 'Вход', Component: SignIn },
        { visible: false, path: '/signup', name: 'Регистрация', Component: SignUp },
        { visible: false, path: '/account', name: 'Личный кабинет', Component: Account },
        { visible: false, path: '/auth:out', name: 'Выход', Component: Home },
        { visible: false, path: '/favorite', name: 'Лайки', Component: Favorite },
        { visible: false, path: '/basket', name: 'Корзина', Component: Basket },
        { visible: false, path: '*', name: 'Error page', Component: NotFound },
        { visible: false, path: '/catalog/item', name: 'товар', Component: Item },
    ]

    // Список моделей роутов для аунтентифицированного пользователя с ролью админ
    private adminRoutes: Array<RouteModel> = [
        { visible: false, path: '/', name: 'Домашняя', Component: Home },
        { visible: true, path: '/catalog', name: 'Каталог', Component: Catalog },
        { visible: true, path: '/delivery', name: 'Доставка ', Component: Delivery },
        { visible: true, path: '/recall', name: 'Отзывы', Component: Recall },
        { visible: true, path: '/constructor', name: 'Конструктор', Component: Constructor },
        { visible: true, path: '/certificates', name: 'Сертификаты', Component: Certificates },
        { visible: true, path: '/sections', name: 'Разрезы', Component: Sections },
        { visible: false, path: '/signin', name: 'Вход', Component: SignIn },
        { visible: false, path: '/signup', name: 'Регистрация', Component: SignUp },
        { visible: false, path: '/account', name: 'Личный кабинет', Component: Account },
        { visible: false, path: '/adminpanel', name: 'Админ панель', Component: Adminpanel },
        { visible: false, path: '/auth:out', name: 'Выход', Component: Home },
        { visible: false, path: '/favorite', name: 'Лайки', Component: Favorite },
        { visible: false, path: '/basket', name: 'Корзина', Component: Basket },
        { visible: false, path: '*', name: 'Error page', Component: NotFound },
        { visible: false, path: '/catalog/item', name: 'товар', Component: Item },
    ]

    // Наблюдаемый текущий список роутов
    // (по умолчнию - для гостя)
    routes: Array<RouteModel> = this.anonymousRoutes

    constructor() {
        makeObservable(this, {
            routes: observable,
            setAnonymousRoutes: action,
            setLoggedRoutes: action,
            setAdminRoutes: action
        })

        // location.listen(({ location, action }) => {
        //     // console.log(location)
        //     //TODO: Считать адрес, и если там есть auth:out --> произвести выход
        //     // if (location.pathname.includes('/auth:out')) this.logout()
        // })
    }



    // Установить в качестве текущего список роутов для гостя
    setAnonymousRoutes = () => this.routes = this.anonymousRoutes

    // Установить в качестве текущего список роутов для аунтентифицированного пользователя
    setLoggedRoutes = () => this.routes = this.loggedRoutes

    // Установить в качестве текущего список роутов для аунтентифицированного пользователя администратора
    setAdminRoutes = () => this.routes = this.adminRoutes

    /**
     * Реакция на изменение значения наблюдаемого свойства userStore.user:
     * если userStore.user установлен,
     * в текущем списке моделей роутов ищем
     * модель, в свойстве name которой содержится подстрока 'Sign out'
     * @memberof RouteStore
     */
    userReaction = reaction(
        () => UserStore.user,
        (user) => {
            if (user) {
                // поиск модели маршрута выхода из учетной записи
                let signOutRoute
                if (user.roleName.includes('ADMIN')) {
                    signOutRoute = this.adminRoutes
                        .find(route => route['path'].includes('/auth:out'))
                } else {
                    signOutRoute = this.loggedRoutes
                        .find(route => route['path'].includes('/auth:out'))
                }

                // в модель роута "Выход" в свойство name
                // записываем текст: Sign out + ИМЯ_ПОЛЬЗОВАТЕЛЯ,
                // где ИМЯ_ПОЛЬЗОВАТЕЛЯ узнаем из наблюдаемого свойства userStore.user
                if (signOutRoute) {
                    signOutRoute['name'] = `${'выйти'.toUpperCase()} (${user.name})`
                }

                if (user.roleName.includes('ADMIN')) {
                    this.setAdminRoutes()
                } else {
                    // ... и меняем текущий список моделей роутов
                    // - на список моделей роутов для вошедшего пользователя
                    this.setLoggedRoutes()
                }

                // Обновляем список продуктов
                // CartStore.fetchCartItems()

                // if (user) {
                //     localStorage.setItem('USER', JSON.stringify(user))
                // } else {
                //     localStorage.removeItem('USER')
                // }

                // выполняем переход на раздел 'Главная'
                // myHistory.replace('/')
            } else {
                // если пользователь не установлен -
                // меняем текущий список моделей роутов
                // на список моделей роутов для пользователя-гостя
                this.setAnonymousRoutes()
                // выполняем переход на раздел 'Вход'
                // CartStore.fetchCartItems()
                // history.replace('/')
            }
        }
    )
}
export { RouteStore }
export default new RouteStore()