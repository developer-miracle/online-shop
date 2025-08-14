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
    useMediaQuery
} from '@mui/material'

// Иконки
import {
    ShoppingCart
} from '@mui/icons-material'

// Модели
import RouteModel from '../../../models/RouteModel'

// Хранилища
import CommonStore from '../../../stores/CommonStore'

// Компоненты
import { NavLink } from 'react-router-dom'
import SizeChart from '../../miscellaneous/SizeChart'


export interface NotFoundProps extends React.HTMLAttributes<HTMLDivElement> {

}

interface Styles {
    [key: string]: SxProps<Theme>
}

const NotFound = ({ }: NotFoundProps) => {
    const { basename } = CommonStore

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

    }, [])

    const styles: Styles = {
        root: {},
    }

    return (
        <Box>
            <Container sx={styles.root} maxWidth='ltl'>

                <SizeChart/>


                <h2>
                    Упс, мы опросили каждого сладкоежку в округе, но никто не знает кто съел данную страницу.
                </h2>
            </Container>
        </Box>
    )
}

export default observer(NotFound)