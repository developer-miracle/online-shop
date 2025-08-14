export interface ICategory {
    id: number
    name: string
}

// Модель для отображения
export default class ProductModel {
    public id: number
    public title: string
    public description: string
    public quantity: number
    public price: number
    public categoryId: number
    public creationTime: string
    // public category: ICategory
    public image: string
    constructor(
        id: number,
        title: string,
        description: string,
        quantity: number,
        price: number,
        categoryId: number,
        creationTime: string,
        // category: ICategory,
        image: string
    ) {
        this.id = id
        this.title = title
        this.description = description
        this.quantity = quantity
        this.price = price
        this.categoryId = categoryId
        this.creationTime = creationTime
        // this.category = category
        this.image = image
    }
}

// Модель для отправки на сервер
export interface ProductModelRequest {
    title: string,
    description: string,

    price: number,
    categoryId: number,
    image: string
}

// Модель для ответа с сервера
export interface ProductModelResponse {
    title: string,
    description: string,

    price: number,
    categoryId: number,
    image: string
}