import { NavLink, Link } from 'react-router-dom'

import Container from '@mui/material/Container'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import { Grid, SxProps, Theme, Typography, useTheme } from '@mui/material'
import useMediaQuery from '@mui/material/useMediaQuery'
import './Footer.css'
import { styled } from '@mui/material/styles'
import { Copyright } from '@mui/icons-material'
import { VariantType, enqueueSnackbar } from 'notistack'
import { CSSProperties } from 'react'
import Newsletter from '../newsletter/Newsletter'

const ValidationTextField = styled(TextField)({
    '& input:valid + fieldset': {
        borderColor: 'green',
        borderWidth: 2,
    },
    '& input:invalid + fieldset': {
        borderColor: 'red',
        borderWidth: 2,
    },
    '& input:valid:focus + fieldset': {
        borderLeftWidth: 6,
        padding: '4px !important', // override inline-style
    },
})

const item = {
    width: '100%',
    maxWidth: '288px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'left',
}

interface Styles {
    [key: string]: SxProps<Theme> | CSSProperties
}

const Footer = () => {

    const theme = useTheme()
    const zero = useMediaQuery(theme.breakpoints.down('zero'))
    const smd = useMediaQuery(theme.breakpoints.down('smd'))
    const mdd = useMediaQuery(theme.breakpoints.down('mdd'))
    const lgd = useMediaQuery(theme.breakpoints.down('lgd'))
    const pad = useMediaQuery(theme.breakpoints.down('pad'))
    const lts = useMediaQuery(theme.breakpoints.down('lts'))
    const ltl = useMediaQuery(theme.breakpoints.down('ltl'))
    const fork = useMediaQuery(theme.breakpoints.down('fork'))

    const copyright = {
        textAlign: (smd || mdd || lgd || pad) ? 'center' : 'start',
        // maxWidth: '300px',
        fontStyle: 'normal',
        fontWeight: '400',
        fontSize: '16px',
        lineHeight: '140%',
        color: '#848484',
    }

    const copyrightLogo = {
        display: 'flex',
        justifyContent: (smd || mdd || lgd || pad) ? 'center' : 'flex-start',
        marginTop: '12px'
    }

    const itemTitle = {
        alignSelf: (smd || mdd || lgd || pad) ? 'center' : 'flex-start',
        fontWeight: '400',
        fontSize: '24px',
        lineHeight: '140%',
        marginBottom: '16px',
    }

    const itemContent = {
        alignItems: (smd || mdd || lgd || pad) ? 'center' : 'start',
        display: 'flex',
        flexDirection: 'column',
        color: "#444444",
        '& a': {
            color: '#2C2C2C',
            textDecoration: 'none',
            marginBottom: '10px',
        },
        '& span': {
            fontStyle: 'normal',
            fontWeight: '400',
            fontSize: '16px',
            lineHeight: '140%',
        }
    }

    const itemContainer = {
        display: 'flex',
        flexDirection: 'row',
        alignItems: (smd || mdd || lgd || pad) ? 'center' : 'baseline',
        height: 'fit-content',
        // justifyContent: (smd || mdd || lgd) ? 'left' : 'center',
        justifyContent: 'center',
        marginTop: '16px',
        marginBottom: '16px',
        width: '100%',
    }

    const styles: Styles = {
        footer: {
            userSelect: 'none',
            color: '#2C2C2C',
        }
    }

    return (
        <Box component={'footer'} sx={styles.footer}>
            <Newsletter />
            {/* navigation */}
            <Container maxWidth="ltl">
                <Grid container >
                    <Grid item zero={12} smd={12} mdd={12} lgd={12} pad={6} lts={4} ltl={3} fork={3}>
                        <Box sx={itemContainer}>
                            <Box sx={item}>
                                <Box sx={itemTitle}>Полезные ссылки</Box>
                                <Box sx={itemContent}>
                                    <Link draggable="false" to='/'><Box component={'span'}>Каталог</Box></Link>
                                    <Link draggable="false" to='/'><Box component={'span'}>Блог</Box></Link>
                                    <Link draggable="false" to='/'><Box component={'span'}>О бренде</Box></Link>
                                    <Link draggable="false" to='/'><Box component={'span'}>Калькулятор</Box></Link>
                                    <Link draggable="false" to='/'><Box component={'span'}>Размеры</Box></Link>
                                    <Link draggable="false" to='/'><Box component={'span'}>Доставка и оплата</Box></Link>
                                    <Link draggable="false" to='/'><Box component={'span'}>Контакты</Box></Link>
                                    <Link draggable="false" to='/'><Box component={'span'}>Подарочные сертификаты</Box></Link>
                                    {/* <Link draggable="false" to='/'><Box component={'span'} sx={{ color: '#F93C00' }}>Распродажа до -40%</Box></Link> */}
                                </Box>
                            </Box>
                        </Box>
                    </Grid>
                    <Grid item zero={12} smd={12} mdd={12} lgd={12} pad={6} lts={4} ltl={3} fork={3}>
                        <Box sx={itemContainer}>
                            <Box sx={item}>
                                <Box sx={itemTitle}>Категории товаров</Box>
                                <Box sx={itemContent}>
                                    <Link draggable="false" to='/'><Box component={'span'}>Новая коллекция 2021</Box></Link>
                                    <Link draggable="false" to='/'><Box component={'span'}>Распродажа купальников</Box></Link>
                                    <Link draggable="false" to='/'><Box component={'span'}>Купальники для серфинга</Box></Link>
                                    <Link draggable="false" to='/'><Box component={'span'}>Лайкра для серфинга</Box></Link>
                                    <Link draggable="false" to='/'><Box component={'span'}>Слитные купальники</Box></Link>
                                    <Link draggable="false" to='/'><Box component={'span'}>Раздельные купальники</Box></Link>
                                    <Link draggable="false" to='/'><Box component={'span'}>Купальники с рукавами</Box></Link>
                                    <Link draggable="false" to='/'><Box component={'span'}>Купальники без рукавов</Box></Link>
                                    <Link draggable="false" to='/'><Box component={'span'}>Купальники с чашечками</Box></Link>
                                </Box>
                            </Box>
                        </Box>
                    </Grid>
                    <Grid item zero={12} smd={12} mdd={12} lgd={12} pad={6} lts={4} ltl={3} fork={3}>
                        <Box sx={itemContainer}>
                            <Box sx={item}>
                                <Box sx={itemTitle}>Часто ищут</Box>
                                <Box sx={itemContent}>
                                    <Link draggable="false" to='/'><Box component={'span'}>Черные купальники с рукавами</Box></Link>
                                    <Link draggable="false" to='/'><Box component={'span'}>Закрытые купальники с рукавами</Box></Link>
                                    <Link draggable="false" to='/'><Box component={'span'}>Купальники с сеткой</Box></Link>
                                    <Link draggable="false" to='/'><Box component={'span'}>Спортивные купальники</Box></Link>
                                    <Link draggable="false" to='/'><Box component={'span'}>Купальнии с принтом</Box></Link>
                                    <Link draggable="false" to='/'><Box component={'span'}>Купальники с закрытыми плечами</Box></Link>
                                </Box>
                            </Box>
                        </Box>
                    </Grid>
                    <Grid item zero={12} smd={12} mdd={12} lgd={12} pad={6} lts={4} ltl={3} fork={3}>
                        <Box sx={itemContainer}>
                            <Box sx={item}>
                                <Box sx={itemTitle}>Контактные данные</Box>
                                <Box sx={itemContent}>
                                    <Box sx={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'center',
                                    }}>
                                        <a draggable="false" href="mailto:rjcvjchzljv9@gmail.com">tortodel@gmail.com</a>
                                        <a draggable="false" href="tel:+79387776655" style={{
                                            color: '#21A5B5'
                                        }}>+7 (938) 777 66 55</a>
                                    </Box>
                                    <Box className='society-style' sx={{
                                        margin: '10px 0',
                                        '& a': {
                                            marginRight: '10px',
                                        }
                                    }}>
                                        <a draggable="false" href=""><img draggable="false" src={require('../../assets/icons/vk.png')} alt='icon vk' /></a>
                                        <a draggable="false" href=""><img draggable="false" src={require('../../assets/icons/what.png')} alt='icon what' /></a>
                                        <a draggable="false" href=""><img draggable="false" src={require('../../assets/icons/fb.png')} alt='icon fb' /></a>
                                        <a draggable="false" href=""><img draggable="false" src={require('../../assets/icons/inst.png')} alt='icon inst' /></a>
                                    </Box>
                                    <Box sx={copyright}>
                                        <Box>
                                            Широкий выбор тортов и кексов по доступным ценам – только в Тортоделе! Закажите прямо сейчас и получите свой десерт быстро и удобно!
                                        </Box>
                                        <Box sx={copyrightLogo}>
                                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                                <Copyright fontSize='small' />
                                            </Box>
                                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                                <Typography variant={'body1'}>
                                                    &nbsp;{new Date().getFullYear()}&nbsp;
                                                </Typography>
                                                <Typography variant={'body1'}>Все права защищены.</Typography>
                                            </Box>
                                        </Box>
                                    </Box>
                                </Box>
                            </Box>
                        </Box>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    )
}

export default Footer

