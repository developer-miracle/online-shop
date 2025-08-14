import * as React from 'react'
import { useEffect, useState } from 'react'
import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Container from '@mui/material/Container'
import Badge, { BadgeProps } from '@mui/material/Badge'
import '../../assets/icons/logo.png'
import './Header.css'
import useMediaQuery from '@mui/material/useMediaQuery'
import MenuItem from '@mui/material/MenuItem'
import Menu from '@mui/material/Menu'
import Avatar from '@mui/material/Avatar'
import IconButton from '@mui/material/IconButton'
import FavoriteBorderOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined'
import Logo from '../logo/Logo'
import { NavLink } from 'react-router-dom'
import Navigation from '../navigation/Navigation'
import { SxProps, Tab, Tabs, Theme, styled, useTheme } from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import CommonStore from '../../stores/CommonStore'
import UserStore from '../../stores/UserStore'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'

import { motion, useScroll } from "motion/react"


const userSettings = ['Профиль', 'Выход']
const userUnknown = [{
    name: 'Вход',
    to: '/signin'
}]

export interface HeaderProps extends React.HTMLAttributes<HTMLDivElement> {

}

interface Styles {
    [key: string]: SxProps<Theme>
}

const StyledBadge = styled(Badge)<BadgeProps>(({ theme }) => ({
    '& .MuiBadge-badge': {
        right: -3,
        top: 13,
        border: `2px solid green`,
        color: 'white',
        backgroundColor: 'green',
        padding: '0 4px',
    },
}))

const Header = () => {
    const { HEADER_HEIGHT, toggleDrawer } = CommonStore
    const { user } = UserStore

    const { scrollYProgress, scrollY } = useScroll()

    const theme = useTheme()
    const smd = useMediaQuery(theme.breakpoints.down('smd'))
    const mdd = useMediaQuery(theme.breakpoints.down('mdd'))
    const lgd = useMediaQuery(theme.breakpoints.down('lgd'))
    const pad = useMediaQuery(theme.breakpoints.down('pad'))
    const lts = useMediaQuery(theme.breakpoints.down('lts'))
    const ltl = useMediaQuery(theme.breakpoints.down('ltl'))
    const fork = useMediaQuery(theme.breakpoints.down('fork'))

    const [visibilityHeader, setVisibilityHeader] = useState(true)

    useEffect(() => {
        window.addEventListener('scroll', scrollListener)

        return () => {
            window.removeEventListener('scroll', scrollListener)
        }
    }, [])

    const scrollListener = () => {
        if (window.scrollY < 90) {
            setVisibilityHeader(true)
        } else {
            setVisibilityHeader(true) //FIXME: Заменить костыль. Иногда разметка остается неизмененной
            setVisibilityHeader(false)
        }
    }

    const [anchorElNav, setAnchorElNav] = React.useState<null | HTMLElement>(null);
    const [anchorElUser, setAnchorElUser] = React.useState<null | HTMLElement>(null);

    const handleOpenNavMenu = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorElNav(event.currentTarget)
    }

    const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorElUser(event.currentTarget)
    }

    const handleCloseNavMenu = () => {
        setAnchorElNav(null)
    }

    const handleCloseUserMenu = () => {
        setAnchorElUser(null)
    }

    const styles: Styles = {
        avatarButton: {
            p: 0,
        },
        avatarIcon: {
            backgroundColor: theme.palette.secondary.main,
            ':hover': {
                backgroundColor: theme.palette.secondary.dark,
                '@media (hover: none)': {
                    backgroundColor: theme.palette.secondary.main,
                }
            }
        },
        avatarUnknown: {
            backgroundColor: theme.palette.secondary.main,
        }
    }

    let element = <Box
        sx={{
            display: 'contents',
            '>button': {
                minWidth: '40px'
            }
        }}>
        {/* <Button>
            <SearchOutlinedIcon fontSize='small' color='primary' />
            <img draggable="false" src={require('../../assets/icons/search.png')} alt='icon search' />
        </Button> */}
        <NavLink className={'link-style'} draggable="false" to={'/favorite'}>
            <IconButton aria-label="favorite">
                <StyledBadge badgeContent={4} color="secondary">
                    <FavoriteBorderOutlinedIcon fontSize='large' color='secondary' />
                </StyledBadge>
            </IconButton>
        </NavLink>
        <NavLink className={'link-style'} draggable="false" to={'/basket'}>
            <IconButton aria-label="basket">
                <StyledBadge badgeContent={4} color="secondary">
                    <ShoppingCartIcon color='secondary' fontSize='large' />
                </StyledBadge>
            </IconButton>
        </NavLink>

        {user ?
            <NavLink className={'link-style'} draggable="false" to={'/account'}>
                {/* <AccountCircleOutlinedIcon fontSize='small' color='primary' /> */}
                <IconButton aria-label="account">

                    <Avatar sx={{ bgcolor: theme.palette.secondary.main, width: 32, height: 32 }}>{user.name[0].toUpperCase()}</Avatar>
                </IconButton>
            </NavLink>
            :
            <NavLink className={'link-style'} draggable="false" to={'/signin'}>
                <StyledBadge badgeContent={0} color="secondary">
                    <IconButton aria-label="account">

                        <Avatar sx={{ bgcolor: theme.palette.secondary.main, width: 32, height: 32 }} alt="" src="/static/images/avatar/2.jpg" />
                    </IconButton>
                </StyledBadge>
            </NavLink>

            // <IconButton onClick={handleOpenUserMenu} sx={styles.avatarButton}>
            //     <Avatar sx={{ bgcolor: theme.palette.primary.main, width: 32, height: 32 }} alt="" src="/static/images/avatar/2.jpg" />
            // </IconButton>

            // <NavLink className={'link-style'} draggable="false" to={'/signin'}>
            //     вход
            // </NavLink>
        }
    </Box>

    return (
        <>
            <AppBar id='appbar' className={'appbar-style'} position='fixed' sx={{
                backgroundColor: theme.palette.background.paper,
                // background: 'transparent!important',
                // backdropFilter: 'blur(10px)',
                height: (smd || mdd || lgd || pad) || !visibilityHeader ? HEADER_HEIGHT.small : HEADER_HEIGHT.high,
                boxShadow: 'none'
                // boxShadow: '1px 1px 5px rgba(0, 0, 0, 0.2)',
            }}>
                <Container maxWidth='ltl'>
                    <Box className={`box-style`}>
                        {/* Широкий хеадер */}
                        <Box sx={{
                            display: (smd || mdd || lgd || pad) ? 'none' : 'flex',
                            visibility: (smd || mdd || lgd) || visibilityHeader ? 'visible' : 'hidden',
                            opacity: (smd || mdd || lgd) || visibilityHeader ? '1' : '0',
                            height: (smd || mdd || lgd) || visibilityHeader ? '50%' : '0%',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            userSelect: 'none',
                            transition: 'ease-in-out .3s !important'
                        }}>
                            {/* phone */}
                            <Box>
                                <a draggable="false" href={'tel:' + process.env.REACT_APP_PHONE} className='phone-number'>{process.env.REACT_APP_PHONE_MASK as string}</a>
                                <span className='text-phone-number'> - бесплатно по России.</span>
                            </Box>
                            {/* logo */}
                            <Logo />
                            {/* user elements */}
                            <Box
                                className={`${visibilityHeader && 'visible'}`}
                                sx={{ display: 'flex', justifyContent: 'space-between', }}>
                                {element}
                            </Box>
                        </Box>
                        {/* header 2 */}
                        <Box sx={{ height: '50%' }}>
                            <Box style={{
                                width: '100%',
                                height: '100%',
                                display: 'flex',
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                alignItems: 'center'
                            }}>
                                <Box sx={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    transition: 'ease-in-out .3s !important'
                                }}>
                                    {/* burger/navigation */}
                                    {(smd || mdd || lgd || pad) ?
                                        <IconButton
                                            sx={{
                                                backgroundColor: theme.palette.secondary.main,
                                                color: 'white',
                                                ':hover': {
                                                    backgroundColor: theme.palette.secondary.dark,
                                                    '@media (hover: none)': {
                                                        backgroundColor: theme.palette.secondary.main,
                                                    }
                                                },
                                            }}
                                            onClick={() => toggleDrawer(true)}
                                        >
                                            <MenuIcon />
                                        </IconButton>
                                        :
                                        <Navigation />
                                    }
                                </Box>
                                {/* <Button className='link-style style-discount'><span>Распродажа до -40%</span></Button> */}
                                {/* logo */}
                                {(smd || mdd || lgd || pad) && <Logo />}
                                {/* Мобильное меню */}
                                <Box sx={{
                                    display: (smd || mdd || lgd || pad) ? 'flex' : 'none',
                                    flexGrow: 0
                                }}>
                                    {/* {
                                        user ?
                                        <IconButton onClick={handleOpenUserMenu} sx={styles.avatarButton}>
                                            <Avatar sx={styles.avatarIcon} alt="User" src="/static/images/avatar/2.jpg" />
                                        </IconButton>
                                        :
                                        <IconButton onClick={handleOpenUserMenu} sx={styles.avatarButton}>
                                            <Avatar sx={styles.avatarUnknown} alt="" src="/static/images/avatar/2.jpg" />
                                            </IconButton>
                                    } */}

                                    {
                                        user ?
                                            <NavLink className={'link-style link-style-mobile'} draggable="false" to={'/account'}>
                                                {/* <AccountCircleOutlinedIcon fontSize='small' color='primary' /> */}
                                                <Avatar sx={{ bgcolor: theme.palette.secondary.main }}>{user.name[0].toUpperCase()}</Avatar>

                                            </NavLink>
                                            :
                                            <NavLink className={'link-style link-style-mobile'} draggable="false" to={'/signin'}>
                                                <Avatar sx={{ bgcolor: theme.palette.secondary.main }} alt="" src="/static/images/avatar/2.jpg" />
                                            </NavLink>
                                    }
                                    <Menu
                                        sx={{ mt: '45px' }}
                                        id="menu-appbar"
                                        anchorEl={anchorElUser}
                                        anchorOrigin={{
                                            vertical: 'top',
                                            horizontal: 'right',
                                        }}
                                        keepMounted
                                        transformOrigin={{
                                            vertical: 'top',
                                            horizontal: 'right',
                                        }}
                                        open={Boolean(anchorElUser)}
                                        onClose={handleCloseUserMenu}
                                    >
                                        {user ? userSettings.map((setting) => (
                                            <MenuItem key={setting} onClick={handleCloseUserMenu}>
                                                <Typography textAlign="center">{setting}</Typography>
                                            </MenuItem>
                                        ))
                                            :
                                            userUnknown.map((setting) => (
                                                <MenuItem key={setting.name} onClick={handleCloseUserMenu}>
                                                    <NavLink className={'link-style'} to={setting.to}>{setting.name}</NavLink>
                                                </MenuItem>
                                            ))}
                                    </Menu>
                                </Box>

                                {/* Узкий хеадер */}
                                {!(smd || mdd || lgd || pad) && <Box
                                    className={`${!visibilityHeader && 'visible'}`}
                                    sx={{
                                        display: 'flex',
                                        visibility: (smd || mdd || lgd) || !visibilityHeader ? 'visible' : 'hidden',
                                        opacity: (smd || mdd || lgd) || !visibilityHeader ? '1' : '0',
                                        // width: (smd || mdd || lgd) || !visibilityHeader ? user ? 'auto' : 'auto' : '0px',
                                        // width: {
                                        //     smd: '140px',
                                        //     mdd: '140px',
                                        //     lgd: '140px',
                                        //     pad: '140px',
                                        //     lts: '140px',
                                        //     ltl: '140px',
                                        //     fork: '140px',
                                        // },
                                        transition: 'ease-in-out .3s !important'
                                    }}>
                                    {element}
                                </Box>}
                            </Box>
                        </Box>
                    </Box>
                </Container >
            </AppBar >
        </>
    )
}

export default Header