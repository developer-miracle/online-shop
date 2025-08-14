import React, {
    useEffect,
    useRef
} from 'react'
import './DrawerMenu.css'
import { observer } from 'mobx-react'

// @MUI
import {
    Box,
    Container,
    SxProps,
    Theme,
    useTheme,
    useMediaQuery,
    Button,
    ListItem,
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Divider,
    IconButton,
    AppBar,
    styled,
    ListItemButtonProps
} from '@mui/material'

// Иконки
import {
    Mail as MailIcon,
    MoveToInbox as InboxIcon,
    ShoppingCart,
    KeyboardArrowUp as KeyboardArrowUpIcon,
    ShoppingBasket,
    Favorite,
} from '@mui/icons-material'
// Модели
import RouteModel from '../../models/RouteModel'

// Хранилища
import CommonStore from '../../stores/CommonStore'

// Компоненты
import { NavLink, NavLinkProps } from 'react-router-dom'
import { Drawer } from '@mui/material'
import Navigation from '../navigation/Navigation'
import RouteStore from '../../stores/RouteStore'


const CustomListItemButton = styled(ListItemButton)<ListItemButtonProps>(({ theme }) => ({
    ':has(>.active)': {
        'a': {
            color: 'white',
        },
        backgroundColor: theme.palette.secondary.main
    }
}))


export interface HeaderProps extends React.HTMLAttributes<HTMLDivElement> {

}

interface Styles {
    [key: string]: SxProps<Theme>
}

const DrawerMenu = ({ }: HeaderProps) => {
    const { toggleDrawer, drawerVisibleFlag } = CommonStore
    const { routes } = RouteStore

    // Создаем массив референсов для элементов NavLink
    const navLinkRefs = useRef<(HTMLAnchorElement | null)[]>([]);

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

        },
        item: {
            ':hover': {
                bgcolor: theme.palette.secondary.main,
                ' a': {
                    color: 'white'
                }
            }
        }
    }

    // Функция для программного вызова клика на NavLink
    const handleClick = (index: number) => (event: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        if (navLinkRefs.current[index]) {
            navLinkRefs.current[index]?.click()
        }
    }

    const DrawerList = (
        <Box sx={{ width: 250 }} role="presentation" onClick={() => toggleDrawer(false)}>
            <List>
                {routes.map((item, index) => {
                    return item.visible &&
                        <ListItem
                            disablePadding
                            key={item.name}
                        >
                            <CustomListItemButton
                                sx={styles.item}
                                // component="button"
                                onClick={handleClick(index)}
                            >
                                <NavLink
                                    ref={element => {
                                        navLinkRefs.current[index] = element
                                    }}
                                    to={item.path}
                                    className={'link-style'}
                                    draggable="false"
                                >
                                    {item.name}
                                </NavLink>
                            </CustomListItemButton>
                        </ListItem>
                })}
            </List>
            <Divider />
            <List>
                <ListItem
                    disablePadding
                >
                    <CustomListItemButton
                        sx={styles.item}
                    // component="button"
                    >
                        <NavLink
                            to={'/basket'}
                            className={'link-style'}
                            draggable="false"
                        >
                            <ListItemIcon >
                                <ShoppingBasket />
                            </ListItemIcon>
                            Корзина
                        </NavLink>
                    </CustomListItemButton>
                </ListItem>
                <ListItem
                    disablePadding
                >
                    <CustomListItemButton
                        sx={styles.item}
                    // component="button"
                    >
                        <NavLink
                            to={'/favorite'}
                            className={'link-style'}
                            draggable="false"
                        >
                            <ListItemIcon >
                                <Favorite />
                            </ListItemIcon>
                            Лайки
                        </NavLink>
                    </CustomListItemButton>
                </ListItem>
            </List>
            {/* <List>
                <ListItem disablePadding>
                    <ListItemButton>
                        <ListItemIcon>
                            <ShoppingBasket />
                        </ListItemIcon>
                        <ListItemText primary={'Корзина'} />
                    </ListItemButton>
                </ListItem>
                <ListItem disablePadding>
                    <ListItemButton>
                        <ListItemIcon>
                            <Favorite />
                        </ListItemIcon>
                        <ListItemText primary={'Лайки'} />
                    </ListItemButton>
                </ListItem>

            </List> */}
            {/* <List>
                {['All mail', 'Trash', 'Spam'].map((text, index) => (
                    <ListItem key={text} disablePadding>
                        <ListItemButton>
                            <ListItemIcon>
                                {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
                            </ListItemIcon>
                            <ListItemText primary={text} />
                        </ListItemButton>
                    </ListItem>
                ))}
            </List> */}
        </ Box>
    )

    return (
        <Drawer open={drawerVisibleFlag} onClose={() => toggleDrawer(false)}>
            {DrawerList}
        </Drawer>
    )
}

export default observer(DrawerMenu)