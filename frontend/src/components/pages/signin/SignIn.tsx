// React
import React, {
    useState,
    useEffect,
    CSSProperties
} from 'react'

// @MUI
import {
    Box,
    Button,
    Container,
    FormControl,
    IconButton,
    Input,
    InputAdornment,
    InputLabel,
    OutlinedInput,
    SxProps,
    TextField,
    TextFieldProps,
    Theme,
    Typography,
    useTheme,
} from '@mui/material'
import './Signin.css'
import { NavLink } from 'react-router-dom'
import CustomButton from '../../buttons/CustomButton'
import { observer } from 'mobx-react'
import UserStore from '../../../stores/UserStore'
import { Visibility, VisibilityOff } from '@mui/icons-material'
import CommonStore from '../../../stores/CommonStore'

interface SignInProps {

}

const SignIn = ({ }: SignInProps) => {
    const { reset, userName, password, setUserName, setUserPassword, login } = UserStore
    const { errorSignInLoginOrPassword } = CommonStore
    const theme = useTheme()

    useEffect(() => {
        reset()
    }, [])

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
        boxSingUp: {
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

    const handleUserNameChange = (event: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
        setUserName(event.target.value)
    }

    const handlePasswordChange = (event: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
        setUserPassword(event.target.value)
    }

    const [showPassword, setShowPassword] = React.useState(false)

    const handleClickShowPassword = () => setShowPassword((show) => !show)

    const handleMouseDownPassword = (
        event: React.MouseEvent<HTMLButtonElement>
    ) => {
        event.preventDefault()
    }

    return (
        <Container maxWidth='ltl' sx={styles.container}>
            <Box sx={styles.box}>
                <Typography variant='h6'>Вход</Typography>

                <Box sx={styles.boxInput}>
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
                    </FormControl>
                </Box>
                <Button
                    id='signInButton'
                    variant='contained'
                    color='secondary'
                    sx={styles.button}
                    onClick={login}
                >
                    Войти
                </Button>
                {errorSignInLoginOrPassword && <Typography id='error-login-password'>{errorSignInLoginOrPassword}</Typography>}
                <Box sx={styles.boxSingUp}>
                    <Typography >Или&nbsp;</Typography>
                    <Box
                        component={'div'}
                        sx={styles.styleNavLink}
                    >
                        <Typography>
                            {/* <NavLink to={'/signup'} style={styleNavLink}>зарегистрироваться</NavLink> */}
                            <NavLink id={"sign-up-button"} to={'/signup'} >создать аккаунт</NavLink>
                        </Typography>
                    </Box>
                </Box>
            </Box>
        </Container>
    )
}

export default observer(SignIn)

interface Styles {
    [key: string]: SxProps<Theme>
}

