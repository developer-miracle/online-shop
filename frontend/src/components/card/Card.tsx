//React
import React, {
    useState,
    useEffect
} from 'react'

import { observer } from 'mobx-react'

//@‌MUI
import {
    Card as CardMUI,
    Box,
    Container,
    SxProps,
    Theme,
    useTheme,
    useMediaQuery,
    CardHeader,
    Avatar,
    IconButton,
    CardMedia,
    CardContent,
    Typography,
    CardActions,
    Collapse,
    styled,
    IconButtonProps,
    CardActionArea,
    Button
} from '@mui/material'

// Иконки
import {
    MoreVert as MoreVertIcon,
    Favorite as FavoriteIcon,
    Share as ShareIcon,
    ExpandMore as ExpandMoreIcon,
    ShoppingCart
} from '@mui/icons-material'
// Модели
import RouteModel from '../../models/RouteModel'

// Хранилища
import CommonStore from '../../stores/CommonStore'

// Компоненты
import { NavLink } from 'react-router-dom'


import { red } from '@mui/material/colors';
import { myHistory } from '../../utils/history'

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    index: number,
    title: string,
}


interface Styles {
    [key: string]: SxProps<Theme>
}

const Card = ({ title, index }: CardProps) => {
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

    const handleClick = () => myHistory.push('/catalog/item')

    return (
        <CardMUI sx={{ maxWidth: 345 }}>
            <CardActionArea onClick={handleClick}>
                <CardMedia
                    component="img"
                    height="140"
                    image="data:image/jpeg;base64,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"
                    alt="green iguana"
                />
                <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                        {title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Lizards are a widespread group of squamate reptiles, with over 6,000
                        species, ranging across all continents except Antarctica
                    </Typography>
                </CardContent>
            </CardActionArea>
            <CardActions>
                <Button size="small" color="primary">
                    Share
                </Button>
            </CardActions>
        </CardMUI>
    )
}

export default observer(Card)