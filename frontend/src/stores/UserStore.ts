import { action, makeObservable, observable } from 'mobx'
import User from '../models/UserModel'
import commonStore from './CommonStore'
import { myHistory } from '../utils/history'

class UserStore {
    readonly HTTP_STATUS_OK = 200

    user: User | null = null
    userName: string = ''
    password: string = ''
    userEmail: string = ''

    constructor() {
        makeObservable(this, {
            user: observable,
            userName: observable,
            password: observable,
            userEmail: observable,
            setUser: action,
            setUserName: action,
            setUserPassword: action,
            reset: action,
            check: action,
            login: action,
            logout: action,
            register: action,
            setUserEmail: action,
        })

        myHistory.listen(history => {
            if (history.location.pathname.includes('/auth:out')) this.logout()
        })
    }

    setUserEmail = (email: string) => this.userEmail = email

    setUser = (user: User | null) => this.user = user

    setUserName = (userName: string) => this.userName = userName

    setUserPassword = (password: string) => this.password = password

    reset = () => {
        this.userName = ''
        this.password = ''
        this.userEmail = ''
    }

    /**
     *  Запрос на конечную точку рест-контроллера аутентификации
     *  для проверки наличия веб-сеанса
     *  и для получения сведений о текущем пользователе
     *
     * @memberof UserStore
     */
    check = () => {
        // Сброс текста возможной предыдущей ошибки
        // commonStore.clearError()
        // Включение анимации ожидания
        // commonStore.setLoading(true)

        fetch(`${commonStore.authBasename}/users/check`, {
            credentials: 'include',
        }).then((response) => {
            // Из полученного отклика сервера извлечь тело - json-string,
            // преобразовать в json-object
            // и передать для дальнейшей обработки
            return response.json()
        }).then((response) => {
            // Если объект отклика сервера получен
            if (response) {
                if (response.status === 'success') {
                    if (response.data) this.user = new User(response.data.name, response.data.roleName)
                } else if (response.status === 'fail') {
                    // Установка в переменную хранилища сообщения об ошибке
                    throw new Error(response.message)
                    // commonStore.setError(response.message)
                }
            }
        }).catch(commonStore.catchError)
            .finally(action(() => {
                // Отключение анимации ожидания
                commonStore.setLoading(false)
            }))
    }

    login = () => {
        // Сброс текста возможной предыдущей ошибки
        commonStore.clearError()
        // Включение анимации ожидания
        commonStore.setLoading(true)
        // Запрос на стандартную конечную точку /login
        // Spring Security Web API
        // с передачей имени и пароля пользователя для входа в учетную запись
        fetch(`${commonStore.authBasename}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'Accept': 'application/json'
            },
            credentials: 'include', // Все что получили с сервера, сохранить в браузере.
            body: `username=${this.userName}&password=${this.password}`
        }).then(response => {
            // Из полученного отклика сервера извлечь код статуса
            // и передать для дальнейшей обработки
            return response.status
        }).then(statusCode => {
            // Если в объекте отклика код статуса равен 200
            if (statusCode === this.HTTP_STATUS_OK) {
                commonStore.clearErrorSignInLoginOrPassword()
                // выполняем переход на раздел 'Личный кабинет'
                myHistory.replace('/account')
                this.check()
            } else {
                commonStore.clearErrorSignInLoginOrPassword()
                commonStore.setErrorSignInLoginOrPassword('Неверный логин или пароль')
                // commonStore.setError("Login or password is wrong")
            }
        }).catch(commonStore.catchError)
            .finally(action(() => {
                // Отключение анимации ожидания
                commonStore.setLoading(false)
            }))
    }

    logout = () => {
        commonStore.setLoading(true)
        fetch(`${commonStore.authBasename}/logout`, {
            credentials: 'include'
        }).then((response) => {
            return response.json()
        }).then((response) => {
            if (response) {
                if (response.status === 'success') {
                    this.setUser(null)
                    // выполняем переход на раздел '/signin'
                    myHistory.replace('/signin')
                } else if (response.status === 'fail') {
                    commonStore.setError(response.message)
                }
            }
        }).catch(commonStore.catchError)
            .finally(action(() => {
                commonStore.setLoading(false)
            }))
    }

    register = () => {

        // ошибка, сервер не отвеччает(его нет по адресу обращения) +
        // ошибка 500 сервер не может выполнить +
        // ошибка 401 авторизации + 
        // 201 статус успешной регистрации


        // Сброс текста возможной предыдущей ошибки
        commonStore.clearError()
        // Включение анимации ожидания
        commonStore.setLoading(true)
        // Запрос на пользовательскую конечную точку /api/auth/user
        // REST-контроллера AuthController
        // с передачей имени и пароля пользователя для регистрации
        fetch(`${commonStore.authBasename}/users`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({ 'name': this.userName, 'password': this.password })
        }).then((response) => {
            // Из полученного отклика сервера извлечь тело (json-строку)
            // и передать для дальнейшей обработки
            if (response.status === 201 || response.status === 409) return response.json()
            else commonStore.throwErrorByStatus(response.status, commonStore.errorsMap)
        }).then((response) => {
            // Если в объекте отклика статус равен 'success'
            if (response.status === 'success') {
                commonStore.clearErrorSignUpLoginOrPassword()
                this.login()
            } else {
                if (response.message === 'This name is already taken') commonStore.setErrorSignUpLoginOrPassword('Пользователь с таким логином уже существует')
                else throw new Error(response.message)
            }
        }).catch(commonStore.catchError)
            .finally(action(() => {
                // Отключение анимации ожидания
                commonStore.setLoading(false)
            }))
    }


}



export { UserStore }
export default new UserStore()