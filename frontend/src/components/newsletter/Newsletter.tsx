import React, {
    CSSProperties,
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
    Button,
    styled,
    TextField
} from '@mui/material'

// Иконки
import {
    ShoppingCart,
    KeyboardArrowRight,
} from '@mui/icons-material'

// Модели
import RouteModel from '../../models/RouteModel'

// Хранилища
import CommonStore from '../../stores/CommonStore'

// Компоненты
import { NavLink } from 'react-router-dom'
import { VariantType, enqueueSnackbar } from 'notistack'

const CssTextField = styled(TextField)({
    width: '280px',
    marginRight: '10px',
    padding: '0px',
    // border: '1px solid #E3E3E3',
    // borderRadius: '15px',
    '& label': {
        // color: '#848484',
        lineHeight: '130%',
        // fontFamily: 'monospace',
    },
    '& .MuiOutlinedInput-input': {
        color: '#2C2C2C !important',
    },
    '& .MuiOutlinedInput-root': {
        borderRadius: '15px',
        height: '50px',
    },
    '& .Mui-focused': {
        color: '#848484 !important',
    },
    '&:hover fieldset': {
        borderColor: '#E3E3E3 !important'
    },
    '& .Mui-focused fieldset': {
        borderColor: '#E3E3E3 !important'
    },
    '& .MuiOutlinedInput-notchedOutline': {
        borderColor: '#E3E3E3'
    }
})

export interface HeaderProps extends React.HTMLAttributes<HTMLDivElement> {

}

interface Styles {
    [key: string]: SxProps<Theme>
}

const Newsletter = ({ }: HeaderProps) => {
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

    const handleClickVariant = (variant: VariantType) => () => {
        enqueueSnackbar('Вы успешно подписались на рассылку!', { variant, autoHideDuration: 4000, anchorOrigin: { horizontal: 'center', vertical: 'bottom' } })
    }

    const styles: Styles = {
        root: {
            background: '#F8F8F8',
            height: 'fit-content',
            padding: '20px 0'
        },
        button: {
            ':hover': {
                boxShadow: 'none',
                // background: 'rgba(44, 44, 44, .4)',
                // '@media (hover: none)': {
                //     backgroundColor: theme.palette.secondary.main,
                // }
            },
            ':active': {
                boxShadow: 'none',
            },
            ':focus': {
                boxShadow: 'none',
            },
            boxShadow: 'none',
            borderRadius: '15px',
            minWidth: '50px',
            width: '50px',
            height: '50px',
        },
        container: {
            display: 'flex',
            flexDirection: smd || mdd || lgd || pad ? 'column' : 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            height: '100%',
        },
        boxContainer: {
            display: 'flex',
            flexDirection: smd || mdd || lgd || pad ? 'column' : 'row',
            width: 'fit-content',
            height: 'fit-content',
            justifyContent: 'space-between'
        },
        image: {
            textAlign: smd || mdd || lgd || pad ? 'center' : 'left',
            mr: (smd || mdd || lgd || pad) ? 0 : 3,
            alignContent: 'center'
        },
        boxTextContent: {
            display: 'flex',
            alignItems: 'center'
        },
        text: {
            textAlign: {
                zero: 'center',
                smd: 'center',
                mdd: 'center',
                lgd: 'center',
                pad: 'left',
                lts: 'left',
                ltl: 'left',
                fork: 'left',
            },
            fontStyle: 'normal',
            fontWeight: '400',
            fontSize: '20px',
            lineHeight: '140%',
            height: 'fit-content',
            mr: smd || mdd || lgd || pad ? 0 : '16px'
        },
        inputBox: {
            maxWidth: '393px',
            width: '100%',
            display: 'flex',
            justifyContent: 'space-between',
            paddingTop: smd || mdd || lgd || pad ? '16px' : '0',
        },
        input: {
            width: '100%',
            maxWidth: '333px'
        },
        icon: {
            color: '#fff'
        },
    }

    return (
        <Box sx={styles.root}>
            <Container maxWidth="ltl" sx={styles.container}>
                <Box sx={styles.boxContainer}>
                    <Box sx={styles.image}>
                        <img draggable="false" src={require('../../assets/icons/letter.png')} alt='icon letter' />
                    </Box>
                    <Box sx={styles.boxTextContent}>
                        <Box sx={styles.text}>
                            Получайте актуальную информацию о всех скидках, распродажах и новых, трендовых коллекциях
                        </Box>
                    </Box>
                </Box>
                <Box sx={styles.inputBox}>
                    <CssTextField sx={styles.input} label="Введите ваш E-mail" id="custom-css-outlined-input" />
                    {/* <ValidationTextField
                            label="CSS validation style"
                            required
                            variant="outlined"
                            defaultValue="Success"
                            id="validation-outlined-input"
                        /> */}
                    <Button
                        sx={styles.button}
                        onClick={handleClickVariant('success')}
                        variant='contained'
                        color='secondary'
                    >
                        <KeyboardArrowRight sx={styles.icon} />
                    </Button>
                </Box>
            </Container>
        </Box >
    )
}

export default observer(Newsletter)