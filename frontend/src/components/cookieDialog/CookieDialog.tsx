import React, {
    useEffect
} from 'react'

import { observer } from 'mobx-react'

// @MUI
import {
    Box,
    Container,
    SxProps,
    Theme,
    useTheme,
    useMediaQuery,
    CssBaseline,
    AppBar,
    Toolbar,
    IconButton,
    Typography,
    Fade,
    Paper,
    Stack,
    Button
} from '@mui/material'

// Иконки
import {
    ShoppingCart,
    Menu
} from '@mui/icons-material'
// Модели
import RouteModel from '../../models/RouteModel'

// Хранилища
import CommonStore from '../../stores/CommonStore'

// Компоненты
import { NavLink } from 'react-router-dom'
import TrapFocus from '@mui/material/Unstable_TrapFocus'

// 4K

export interface HeaderProps extends React.HTMLAttributes<HTMLDivElement> {

}

interface Styles {
    [key: string]: SxProps<Theme>
}

const CookieDialog = ({ }: HeaderProps) => {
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
    const fork = useMediaQuery(theme.breakpoints.down('fork'))

    const styles: Styles = {
        root: {

        },
    }

    useEffect(() => {

    }, [])

    const [bannerOpen, setBannerOpen] = React.useState(true)

    const closeBanner = () => {
        setBannerOpen(false)
    }

    return (
        <React.Fragment>
            <CssBaseline />
            {/* <AppBar position="fixed" component="nav">
                <Toolbar>
                    <IconButton size="large" edge="start" color="inherit" aria-label="menu">
                        <Menu />
                    </IconButton>
                </Toolbar>
            </AppBar>
            <Container component="main" sx={{ pt: 3 }}>
                <Toolbar />
                <Typography paragraph>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
                    tempor incididunt ut labore et dolore magna aliqua. Rhoncus dolor purus non
                    enim praesent elementum facilisis leo vel. Risus at ultrices mi tempus
                    imperdiet.
                </Typography>
                <Typography paragraph>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
                    tempor incididunt ut labore et dolore magna aliqua. Rhoncus dolor purus non
                    enim praesent elementum facilisis leo vel. Risus at ultrices mi tempus
                    imperdiet.
                </Typography>
            </Container> */}
            <TrapFocus open disableAutoFocus disableEnforceFocus>
                <Fade appear={false} in={bannerOpen}>
                    <Paper
                        role="dialog"
                        aria-modal="false"
                        aria-label="Cookie banner"
                        square
                        variant="outlined"
                        tabIndex={-1}
                        sx={{
                            position: 'fixed',
                            bottom: 0,
                            left: 0,
                            right: 0,
                            m: 0,
                            p: 2,
                            borderWidth: 0,
                            borderTopWidth: 1,
                            zIndex: 2
                        }}
                    >
                        <Stack
                            direction={{
                                zero: 'column',
                                smd: 'column',
                                mdd: 'column',
                                lgd: 'column',
                                pad: 'row'
                            }}
                            justifyContent="space-between"
                            gap={2}
                        // flexWrap={'nowrap'}
                        >
                            <Box
                                sx={{
                                    flexShrink: 1,
                                    alignSelf: {
                                        zero: 'flex-start',
                                        smd: 'flex-start',
                                        mdd: 'flex-start',
                                        lgd: 'flex-start',
                                        pad: 'center'
                                    },
                                }}
                            >
                                <Typography fontWeight="bold">Этот вебсайт использует куки</Typography>
                                <Typography variant="body2">
                                    Мы используем cookie для быстрой и удобной работы сайта. Продолжая пользоваться сайтом, вы соглашаетесь с использованием файлов cookie.
                                </Typography>
                            </Box>
                            <Stack
                                gap={2}
                                direction={{
                                    zero: 'column',
                                    smd: 'row',
                                    mdd: 'row',
                                    lgd: 'row',
                                    pad: 'row'
                                }}
                                sx={{
                                    flexShrink: 0,
                                    alignSelf: {
                                        zero: 'center',
                                        smd: 'center',
                                        mdd: 'center',
                                        lgd: 'center',
                                        pad: 'center'
                                    },
                                }}
                            >
                                <Button size="small" onClick={closeBanner} variant="outlined" color='secondary' sx={{ color: '#E78D7B', borderColor: '#E78D7B' }}>
                                    Подтверждаю
                                </Button>
                                <Button size="small" onClick={closeBanner} sx={{ color: 'black' }}>
                                    Информация
                                </Button>
                            </Stack>
                        </Stack>
                    </Paper>
                </Fade>
            </TrapFocus>
        </React.Fragment>
    )
}

export default observer(CookieDialog)