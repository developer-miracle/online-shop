//React
import React, {
    useState,
    useEffect
} from 'react'

import { observer } from 'mobx-react'

//@‌MUI
import {
    Breadcrumbs as BreadcrumbsMUI,
    Box,
    Container,
    SxProps,
    Theme,
    useTheme,
    useMediaQuery,
    Typography,
    styled,
    Chip,
    emphasize
} from '@mui/material'

// Иконки
import {
    Home as HomeIcon,
    ShoppingCart
} from '@mui/icons-material'

// Модели
import RouteModel from '../../models/RouteModel'

// Хранилища
import CommonStore from '../../stores/CommonStore'

// Компоненты
import { Link, NavLink, useLocation } from 'react-router-dom'
import RouteStore from '../../stores/RouteStore'

export interface BreadcrumbsProps extends React.HTMLAttributes<HTMLDivElement> {

}

interface Styles {
    [key: string]: SxProps<Theme>
}

const Breadcrumbs = ({ }: BreadcrumbsProps) => {
    const { routes } = RouteStore
    const { title } = CommonStore
    let modifiedTitle = title.charAt(0).toUpperCase() + title.slice(1)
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
        root: {
            paddingY: 2
        },
    }
    const location = useLocation()
    const pathnames = location.pathname.split('/').filter((x) => x)
    return (
        <BreadcrumbsMUI aria-label="breadcrumb" maxItems={3} sx={styles.root}>
            <Link color="inherit" to="/">
                <HomeIcon sx={{ mr: 0.5 }} fontSize="inherit" />
                {modifiedTitle}
            </Link>
            {pathnames.map((value, index) => {
                const last = index === pathnames.length - 1;
                const to = `/${pathnames.slice(0, index + 1).join('/')}`;
                return last ? (
                    <Typography color="text.primary" key={to}>
                        {routes.find(item => item.path == to)?.name}
                    </Typography>
                ) : (
                    <Link color="inherit" to={to} key={to}>
                        {routes.find(item => item.path == to)?.name}
                    </Link>
                );
            })}
        </BreadcrumbsMUI>
    )
}

export default observer(Breadcrumbs)