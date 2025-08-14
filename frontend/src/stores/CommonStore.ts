import { observable, action, makeObservable } from 'mobx'
class CommonStore {

    // Высота хеадера
    HEADER_HEIGHT = {
        small: '60px',
        high: '120px'
    }

    // Стандартные сообщения
    MESSAGES = {
        defaultTitleMessage: 'Ой, что-то пошло не так',
        defaultMessage: 'Мы не смогли выполнить запрос',
        error500Message: 'Сервер не понимает запрос',
        error401Message: 'Несанкционированный запрос',
        error409Message: '',
    }

    //  Название сайта
    readonly title = process.env.REACT_APP_NAMETAG as string
    //  URL REST API основной адрес
    readonly basename: string = `http://${process.env.REACT_APP_BACKEND_IP}:${process.env.REACT_APP_BACKEND_PORT}/api`
    //  URL REST API основной адрес
    readonly authBasename: string = `http://${process.env.REACT_APP_BACKEND_IP}:${process.env.REACT_APP_BACKEND_PORT}/api/auth`

    // Флаг ожидания загрузки данных с сервера
    loading: boolean = false
    // Текст ошибки
    error: string = ''

    // Текст ошибки при неверное логине или парооле
    errorSignInLoginOrPassword: string = ''
    // Текст ошибки при регистрации, если пользователь в данны логином и паролем уже существует
    errorSignUpLoginOrPassword: string = ''

    // Флаг переключения всплывающего меню для мобильных версий ширины экрана
    drawerVisibleFlag: boolean = false
    // Флаг переключения всплывающего меню для фильтров каталога
    drawerFiltersVisibleFlag: boolean = false
    // Флаг видимости информационного окна cookie
    cookieVisible: boolean = false
    // Флаг скрывающий меню создания и редактирования продукта
    editProductMenuVisible: boolean = false

    // Количество строк на странице для отображения в админке
    rowsPerPageAdminProductMenu: number = 5

    constructor() {
        makeObservable(this, {
            loading: observable,
            error: observable,
            errorSignInLoginOrPassword: observable,
            editProductMenuVisible: observable,
            errorSignUpLoginOrPassword: observable,
            drawerVisibleFlag: observable,
            drawerFiltersVisibleFlag: observable,
            cookieVisible: observable,
            rowsPerPageAdminProductMenu: observable,
            toggleLoading: action,
            setLoading: action,
            toggleDrawer: action,
            toggleFiltersDrawer: action,
            setError: action,
            clearError: action,
            setErrorSignInLoginOrPassword: action,
            setErrorSignUpLoginOrPassword: action,
            clearErrorSignInLoginOrPassword: action,
            clearErrorSignUpLoginOrPassword: action,
            setEditProductMenuVisible: action,
            setRowsPerPageAdminProductMenu: action,
        })
    }

    // Действия, которые могут менять значение наблюдаемых свойств

    setRowsPerPageAdminProductMenu = (rows: number) => this.rowsPerPageAdminProductMenu = rows

    // Установка значения для флага видимости меню создания и редактирования продукта
    setEditProductMenuVisible = (flag: boolean) => this.editProductMenuVisible = flag

    // Установка значения для флага ожидания загрузки
    toggleLoading = () => this.loading = !this.loading

    // Установка значения для флага ожидания загрузки
    setLoading = (loading: boolean) => this.loading = loading

    // Установить текст ошибки
    setError = (error: string): void => {
        this.error = error
    }

    // Очистить текст ошибки
    clearError = (): void => {
        this.error = ''
    }

    setErrorSignInLoginOrPassword = (error: string) => {
        this.errorSignInLoginOrPassword = error
    }
    setErrorSignUpLoginOrPassword = (error: string) => {
        this.errorSignUpLoginOrPassword = error
    }

    clearErrorSignInLoginOrPassword = () => {
        this.errorSignInLoginOrPassword = ''
    }
    clearErrorSignUpLoginOrPassword = () => {
        this.errorSignUpLoginOrPassword = ''
    }

    // Переключение флага отображения бокового меню для мобильного представления
    toggleDrawer = (flag: boolean) => this.drawerVisibleFlag = flag
    // Переключение флага отображения бокового меню для отображения фильтров
    toggleFiltersDrawer = (flag: boolean) => this.drawerFiltersVisibleFlag = flag

    // Флаг, указывающий на то, каким образом была загруженна страничка (через кнопку или со строки поиска)
    // flagButtonOrSearchStringEvent: boolean = false

    // flagButtonOrSearchStringEventToggle(flag: boolean) {
    //     this.flagButtonOrSearchStringEvent = flag
    // }

    // article: string = '02200'
    // marks = [
    //     {
    //         value: 0,
    //         label: '2 кг',
    //         text: '3-5 человек',
    //         multiplier: 2, // Множитель. Для правильного отображения суммы в реальном времени.
    //     },
    //     {
    //         value: 20,
    //         label: '2.5 кг',
    //         text: '5-7 человек',
    //         multiplier: 2.5,
    //     },
    //     {
    //         value: 40,
    //         label: '3 кг',
    //         text: '7-9 человек',
    //         multiplier: 3,
    //     },
    //     {
    //         value: 60,
    //         label: '4 кг',
    //         text: '9-11 человек',
    //         multiplier: 4,
    //     },
    //     {
    //         value: 80,
    //         label: '5 кг',
    //         text: '11-13 человек',
    //         multiplier: 5,
    //     },
    //     {
    //         value: 100,
    //         label: '6 кг',
    //         text: '13-15 человек',
    //         multiplier: 6,
    //     },
    // ];

    // images = [
    //     {
    //         title: 'qwerqwer',
    //         label: 'крем "тафито" + варёная сгущенка + масло + шоколад и эклеры со сливками',
    //         imgPath: img1
    //     },
    //     {
    //         title: 'eqwrewr',
    //         label: 'творожный крем + фрукты(банан, киви, клубника)',
    //         imgPath: img2
    //     },
    //     {
    //         title: 'qwerwer',
    //         label: 'заварной крем, взбитые сливки',
    //         imgPath: img3
    //     },
    //     {
    //         title: 'qwererwqewr',
    //         label: 'заварной крем',
    //         imgPath: img4
    //     },
    //     {
    //         title: 'ewqrqewrq',
    //         label: 'сливочный крем',
    //         imgPath: img5
    //     },
    //     {
    //         title: 'rqewrqwer',
    //         label: 'взбитые сливки + киви + шоколадный бисквит',
    //         imgPath: img6
    //     },
    // ];

    // @observable activeMark: string | null = null

    // @action turnButtonIsDisabled(flag: boolean) {
    //     this.buttonIsDisabled = flag
    // }



    // @action setActiveMark(value: string) {
    //     this.activeMark = value
    // }

    /** Объект с парами ключей-значений статуса ошибки и варианта ответа соответственно */
    errorsMap: { [key: number]: string } = {
        500: this.MESSAGES.error500Message,
        401: this.MESSAGES.error401Message,
    }

    /**
     * Выбрасывает ошибку, если встречает статус-код из списка errorsMap, передаваемый в качестве агрумента
     * @param status статус-код
     */
    throwErrorByStatus = (status: number, errorsMap: { [key: number]: string }) => {
        if (errorsMap.hasOwnProperty(status)) {
            throw new Error(errorsMap[status])
        } else {

            // Handle error for unsupported status
            throw new Error("") // Unsupported status \ Неподдерживаемый статус
        }
    }

    /**
     * Обработчик ошибки общего назначения
     * @param error экземпляр ошибки
     */
    catchError = (error: Error) => {
        // Установка в переменную хранилища сообщения об ошибке
        if (error.message === 'Failed to fetch') this.setError(this.MESSAGES.defaultMessage) // Ошибка, сервер не отвечает(его нет по адресу обращения)
        else this.setError(error.message)
        // перевыброс объекта аргументов исключения
        // throw error
    }


}

// Делаем доступрым для импорта из текущего модуля
// Сам тип хранилища CommonStore
// import { CommonStore } from 'CommonStore'

export { CommonStore }

// Делаем доступным для импорта из текущего модуля по умолчанию
// Экземпляр общего хранилища типа CommonStore
// import name from 'CommonStore'

export default new CommonStore()