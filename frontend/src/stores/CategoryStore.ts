import { action, makeObservable, observable } from 'mobx'
import CategoryModel from '../models/CategoryModel'
import CommonStore from './CommonStore'


class CategoryStore {
    categories: Array<CategoryModel> | undefined
    loading: boolean = false

    constructor() {
        makeObservable(this, {
            categories: observable,
            loading: observable,
            fetchCategories: action,
        })
    }

    setCategories = (categories: CategoryModel[]) => {
        this.categories = categories
    }

    setLoading = (loading: boolean) => {
        this.loading = loading
    }

    fetchCategories: () => Promise<unknown> = () => {
        return new Promise((resolve, reject) => {
            this.setLoading(true)
            fetch(CommonStore.basename + '/categories')
                .then(response => response.json())
                .then(data => {
                    this.setCategories(data.data)
                })
                .catch(error => {
                    reject(error)
                    console.log(error)
                })
                .finally(
                    () => {
                        this.setLoading(false)
                        resolve(null)
                    }
                )
        })
    }
}

export { CategoryStore }
export default new CategoryStore()