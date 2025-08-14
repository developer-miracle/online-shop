import { observable, action, makeObservable, computed, reaction } from 'mobx'

import CommonStore from './CommonStore'
import ProductModel, { ProductModelRequest } from '../models/ProductModel'
import CategoryStore from './CategoryStore'
import UserStore from './UserStore'

class ProductStore {
    products: Array<ProductModel> = []
    productsCount: number = 0

    id: number | undefined = undefined
    title: string = ''
    description: string = ''
    price: string = ''
    category: string = ''
    image: string = ''

    constructor() {
        makeObservable(this, {
            products: observable,
            productsCount: observable,
            id: observable,
            title: observable,
            description: observable,
            price: observable,
            category: observable,
            image: observable,

            // getProductsPageWithCategoryComputed: computed,
            setProductCount: action,
            setProducts: action,
            fetchProductsPage: action,
            fetchProductsCount: action,
            setId: action,
            setTitle: action,
            setDescription: action,
            setPrice: action,
            setCategory: action,
            setImage: action
        })
    }

    setId = (id: number) => this.id = id
    setTitle = (title: string) => this.title = title
    setDescription = (description: string) => this.description = description
    setPrice = (price: string) => this.price = price
    setCategory = (category: string) => this.category = category
    setImage = (image: string) => this.image = image
    setProductCount = (count: number) => this.productsCount = count
    setProducts = (products: ProductModel[]) => this.products = products

    // Метод получения продуктов
    fetchProductsPage = (page: number, size: number) => {
        CommonStore.setLoading(true);
        const options: RequestInit = {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'Accept': 'application/json'
            },
            credentials: 'include'
        };
        return fetch(`${CommonStore.basename}/products?page=${page}&size=${size}`, options)
            .then(response => response.json())
            .then(data => {
                if (data.status === 'fail') {
                    throw new Error(data.message);
                }
                if (data.data) {
                    this.setProducts(data.data);
                }
                return this.products;
            })
            .catch(error => {
                console.log(error);
                throw error;
            })
            .finally(() => {
                CommonStore.setLoading(false);
            });
    }
  
    // Метод получения количества продуктов
    fetchProductsCount = () => {
        return fetch(CommonStore.basename + '/products/count')
            .then(response => response.json())
            .then(data => {
                this.setProductCount(data.data)
            })
            .catch(error => console.log(error))
            .finally(
                () => CommonStore.setLoading(false)
            )
    }

    // Метод добавления нового продукта
    sendNewProduct = () => {
        let newProduct: ProductModelRequest = {
            title: this.title,
            description: this.description,
            price: this.price as unknown as number,
            categoryId: this.category as unknown as number,
            image: this.image,
        }

        return fetch(CommonStore.basename + '/products', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify(newProduct)
        })
            .then(response => response.json())
            .then(data => {
                if (data.status === 'success') {
                    this.fetchCategoriesAndProducts(0, CommonStore.rowsPerPageAdminProductMenu)
                }
            })
            .catch(error => console.log(error))
    }

    /**
    * Загружает категории, количество товаров и страницу товаров последовательно.
    * Используй для инициализации данных на странице товаров.
    */
    fetchCategoriesAndProducts = (page: number, size: number) => {
        CommonStore.setLoading(true)
        // Пауза в 10 секунд для тестирования
        // return new Promise((resolve) => setTimeout(resolve, 10000))
        return CategoryStore.fetchCategories()
            .then(() => this.fetchProductsPage(page, size))
            .then(() => this.fetchProductsCount())
            .catch((error) => {
                console.log('Ошибка при загрузке категорий или продуктов', error)
                //TODO: Сообщение об ошибке
                // CommonStore.setErrorMessage('Ошибка при загрузке категорий или продуктов')   
            })
            .finally(() => {
                CommonStore.setLoading(false)
            });
    }
}

const productStore = new ProductStore()

// eslint-disable-next-line @typescript-eslint/no-unused-vars
// const countChangeReaction = reaction(
//     () => productStore.productsCount,
//     (state, prevstate) => {
//         if (state !== prevstate)
//             productStore.fetchProductsPage(0, 5)
//     })

export { ProductStore }
export default productStore