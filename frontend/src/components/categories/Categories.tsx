//React
import React, {
    useState,
    useEffect
} from 'react'

import { observer } from 'mobx-react'

//@‌MUI
import {
    Box,
    Container,
    SxProps,
    Theme,
    useTheme,
    useMediaQuery,
    Grid
} from '@mui/material'

// Иконки
import {
    ShoppingCart
} from '@mui/icons-material'

// Модели
import RouteModel from '../../models/RouteModel'

// Хранилища
import CommonStore from '../../stores/CommonStore'

// Компоненты
import { NavLink } from 'react-router-dom'
import ProductStore from '../../stores/ProductStore'

export interface CategoriesProps extends React.HTMLAttributes<HTMLDivElement> {

}

interface Styles {
    [key: string]: SxProps<Theme>
}

const Categories = ({ }: CategoriesProps) => {
    const { basename, loading, setLoading } = CommonStore
    // const { fetchCategories } = ProductStore
    const [datatext, setDatatext] = useState('')

    // Размеры экранов
    const theme = useTheme()
    const zero = useMediaQuery(theme.breakpoints.down('zero'))  // 0 - smd
    const smd = useMediaQuery(theme.breakpoints.down('smd'))    // Small device
    const mdd = useMediaQuery(theme.breakpoints.down('mdd'))    // Medium device
    const lgd = useMediaQuery(theme.breakpoints.down('lgd'))    // Large device
    const pad = useMediaQuery(theme.breakpoints.down('pad'))    // Pad
    const lts = useMediaQuery(theme.breakpoints.down('lts'))    // Laptop standart
    const ltl = useMediaQuery(theme.breakpoints.down('ltl'))    // Laptop large
    const fork = useMediaQuery(theme.breakpoints.down('fork'))  // 4K

    useEffect(() => {
        // fetchCategories()
    }, [])

    const loadingMarkup = loading ? <div>Загрузка...</div> : datatext

    const styles: Styles = {
        root: {},
    }

    return (
        <Grid container>
            <Grid item smd={12} mdd={12} lgd={12} pad={12} lts={12} ltl={12} fork={12}>
                <section>
                    {loadingMarkup}
                </section>
            </Grid>
        </Grid>
    )
}

export default observer(Categories)