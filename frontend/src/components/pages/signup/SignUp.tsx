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
    Typography,
    TextField,
    FormControl,
    InputLabel,
    Input,
    InputAdornment,
    IconButton,
    Button,
    FormHelperText
} from '@mui/material'

// Иконки
import {
    Visibility,
    VisibilityOff,
    ShoppingCart
} from '@mui/icons-material'

// Модели
import RouteModel from '../../../models/RouteModel'

// Хранилища
import CommonStore from '../../../stores/CommonStore'
import UserStore from '../../../stores/UserStore'

// Компоненты
import { NavLink } from 'react-router-dom'

export interface SignUpProps extends React.HTMLAttributes<HTMLDivElement> {

}

interface Styles {
    [key: string]: SxProps<Theme>
}

const SignUp = ({ }: SignUpProps) => {
    const { reset, userName, password, setUserName, setUserPassword, register, userEmail, setUserEmail } = UserStore
    const { errorSignUpLoginOrPassword } = CommonStore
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
        reset()
    }, [])

    const handleUserEmailChange = (event: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
        setUserEmail(event.target.value)
    }

    const handleUserNameChange = (event: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
        setUserName(event.target.value)
    }

    const handlePasswordChange = (event: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
        setUserPassword(event.target.value)
    }

    const handlePasswordConfirmChange = (event: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
        setPasswordConfirm(event.target.value)
    }

    const [showPassword, setShowPassword] = React.useState(false)
    const [showPasswordConfirm, setShowPasswordConfirm] = React.useState(false)
    const [passwordConfirm, setPasswordConfirm] = React.useState('')

    const handleClickShowPassword = () => setShowPassword((show) => !show)
    const handleClickShowPasswordConfirm = () => setShowPasswordConfirm((show) => !show)

    const handleMouseDownPassword = (
        event: React.MouseEvent<HTMLButtonElement>
    ) => {
        event.preventDefault()
    }

    const styles: Styles = {
        root: {
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
        },
        container: {
            display: 'flex',
            justifyContent: 'center'
        },
        box: {
            color: 'black',
            // backgroundColor: 'black',
            width: '100%',
            maxWidth: '380px',
            // height: '380px',
            margin: '20px 0 40px 0',
            display: 'flex',
            flexDirection: 'column'
        },
        boxSingIn: {
            display: 'flex',
            marginTop: '24px',
            justifyContent: 'center',
        },
        boxInput: {
            display: 'flex',
            flexDirection: 'column',
            margin: '6px 0 24px 0'
        },
        button: {
            color: 'white',
            boxShadow: 'none',
            ':hover': {
                // background: theme.palette.secondary.main,
                boxShadow: 'none',
                // '@media (hover: none)': {
                //     backgroundColor: theme.palette.secondary.main,
                // }
            },
            '& .MuiInputBase-root-MuiInput-root:hover:not(.Mui-disabled, .Mui-error):before': {
                boxShadow: 'none',
            },
        },
        textfield: {
            '&.MuiFormControl-root.MuiTextField-root:hover': {
                '& :before': {
                    borderBottom: '1px solid gray',
                },
                '& :after': {
                    borderBottom: '1px solid gray',
                },
            },
            '&.MuiFormControl-root.MuiTextField-root': {
                '& :after': {
                    borderBottom: '1px solid gray',
                },
            },
            marginBottom: '6px'
        },
        passwordField: {
            '& .MuiInputBase-root.MuiInput-root:hover': {
                '&:before': {
                    borderBottom: '1px solid gray',
                },
                '&:after': {
                    borderBottom: '1px solid gray',
                },
            },
            '& .MuiInputBase-root.MuiInput-root': {
                '&:after': {
                    borderBottom: '1px solid gray',
                },
                '& .MuiInputAdornment-root > .MuiButtonBase-root': {
                    padding: '3px',
                }
            },
        },
        styleNavLink: {
            '& *': {
                textDecoration: 'none',
                color: theme.palette.secondary.main,
                ":hover": {
                    color: theme.palette.secondary.dark,
                }
            }
        }
    }

    return (
        <Container maxWidth='ltl' sx={styles.container}>
            <Box sx={styles.box}>
                <Typography variant='h6'>Регистрация</Typography>

                <Box sx={styles.boxInput}>
                    <TextField
                        sx={styles.textfield}
                        id="text-field-email"
                        label="Почта"
                        variant="standard"
                        value={userEmail}
                        onChange={handleUserEmailChange}
                        type={'text'}
                    />
                    <TextField
                        sx={styles.textfield}
                        id="text-field-username"
                        label="Логин"
                        variant="standard"
                        value={userName}
                        onChange={handleUserNameChange}
                        type={'text'}
                    />
                    <FormControl
                        sx={styles.passwordField}
                        variant="standard"
                        onSubmit={() => console.log('submit')}
                    >
                        <InputLabel htmlFor="standard-adornment-password">
                            Пароль
                        </InputLabel>
                        <Input
                            id="text-field-password"
                            type={showPassword ? 'text' : 'password'}
                            endAdornment={
                                <InputAdornment position="end">
                                    <IconButton
                                        aria-label="toggle password visibility"
                                        onClick={handleClickShowPassword}
                                        onMouseDown={handleMouseDownPassword}
                                    >
                                        {showPassword ? <VisibilityOff /> : <Visibility />}
                                    </IconButton>
                                </InputAdornment>
                            }
                            value={password}
                            onChange={handlePasswordChange}
                        />
                        {/* <FormHelperText id="my-helper-text" >We'll never share your email.</FormHelperText> */}
                    </FormControl>
                    <FormControl
                        sx={styles.passwordField}
                        variant="standard"
                    >
                        <InputLabel htmlFor="standard-adornment-password-confirm">
                            Повторите пароль
                        </InputLabel>
                        <Input
                            id="text-field-password-confirm"
                            type={showPasswordConfirm ? 'text' : 'password'}
                            endAdornment={
                                <InputAdornment position="end">
                                    <IconButton
                                        aria-label="toggle password visibility"
                                        onClick={handleClickShowPasswordConfirm}
                                        onMouseDown={handleMouseDownPassword}
                                    >
                                        {showPasswordConfirm ? <VisibilityOff /> : <Visibility />}
                                    </IconButton>
                                </InputAdornment>
                            }
                            value={passwordConfirm}
                            onChange={handlePasswordConfirmChange}
                        />
                    </FormControl>
                </Box>
                <Button
                    id='signUpButton'
                    variant='contained'
                    color='secondary'
                    sx={styles.button}
                    onClick={register}
                >
                    Зарегистрировать
                </Button>
                {errorSignUpLoginOrPassword && <Typography id='error-login-password'>{errorSignUpLoginOrPassword}</Typography>}
                <Box sx={styles.boxSingIn}>
                    <Typography >Или&nbsp;</Typography>
                    <Box
                        component={'div'}
                        sx={styles.styleNavLink}
                    >
                        <Typography>
                            {/* <NavLink to={'/signup'} style={styleNavLink}>зарегистрироваться</NavLink> */}
                            <NavLink to={'/signin'} >войти</NavLink>
                        </Typography>
                    </Box>
                </Box>
            </Box>
        </Container>
    )
}

export default observer(SignUp)

