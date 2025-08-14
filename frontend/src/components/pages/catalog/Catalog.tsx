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
    Grid,
    Paper,
    styled,
    Button
} from '@mui/material'

// Иконки
import {
    ShoppingCart
} from '@mui/icons-material'

// Модели
import RouteModel from '../../../models/RouteModel'

// Хранилища
import CommonStore from '../../../stores/CommonStore'
import ProductStore from '../../../stores/ProductStore'

// Компоненты
import { NavLink } from 'react-router-dom'
import Card from '../../card/Card'
import Breadcrumbs from '../../breadcrumbs/Breadcrumbs'
import Filters from '../../filters/Filters'

export interface CatalogProps extends React.HTMLAttributes<HTMLDivElement> {

}

interface Styles {
    [key: string]: SxProps<Theme>
}

const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
    ...theme.typography.body1,
    padding: theme.spacing(1),
    textAlign: 'center',
    color: theme.palette.text.secondary,
}));

const Catalog = ({ }: CatalogProps) => {
    const { toggleFiltersDrawer } = CommonStore
    const { products } = ProductStore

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
            paddingY: '2px'
        },
    }

    const handleClick = () => {
        toggleFiltersDrawer(true)
    }

    return (
        <Box>
            <Container sx={styles.root} maxWidth='ltl' >
                <Breadcrumbs />
                <Button variant='contained' color='secondary' sx={{ color: 'white' }} onClick={handleClick}>
                    Фильтры
                </Button>
                {/* <Grid container spacing={2}> */}
                {/* <Grid item zero={12} pad={'auto'}>
                        <Filters />
                    </Grid> */}
                <Grid /* item */ zero spacing={2} container>
                    {
                        products?.map((_, index) => (
                            <Grid key={index} item zero={12} mdd={6} lgd={6} pad={4} lts={3} ltl={3}>
                                <Card title={_.title} index={index} />
                            </Grid>
                        ))
                    }
                </Grid>
                {/* </Grid> */}
            </Container>
        </Box >
    )
}

export default observer(Catalog)