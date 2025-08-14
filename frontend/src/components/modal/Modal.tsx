//React
import React, {
    useState,
    useEffect
} from 'react'

import { observer } from 'mobx-react'

//@‌MUI
import {
    Modal as ModalMUI,
    Box,
    Container,
    SxProps,
    Theme,
    useTheme,
    useMediaQuery,
    Button,
    Typography
} from '@mui/material'

// Иконки
import {
    ShoppingCart
} from '@mui/icons-material'

// Модели
import RouteModel from '../../models/RouteModel'

// Хранилища
import CommonStore from '../../stores/CommonStore'

// Компоненты
import { NavLink } from 'react-router-dom'

export interface ModalProps extends React.HTMLAttributes<HTMLDivElement> {

}

interface Styles {
    [key: string]: SxProps<Theme>
}

const Modal = ({ }: ModalProps) => {
    const { basename, error, clearError, MESSAGES } = CommonStore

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

    const handleClose = () => clearError()

    useEffect(() => {

    }, [])

    const styles: Styles = {
        box: {
            position: 'absolute' as 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            bgcolor: 'background.paper',
            boxShadow: 24,
            borderRadius: '5px',
            p: 2,
            minWidth: '200px',
            maxWidth: '400px',
            // width: '100%'
            display: 'flex',
            flexDirection: 'column',
            flexWrap: 'wrap-reverse',
            ':focus-visible': {
                outline: 'none'
            }
        },
        ModalMUI: {

            // border: '1px solid #ff0'
        },
        button: {
            // mt: 2,
            width: 'fit-content'
        }
    }

    const buttonText = 'Повторить'

    return (
        <Box>
            {/* <Container sx={styles.root} maxWidth='ltl'> */}
            {/* <Button variant='contained' color='success' onClick={handleOpen}>Open modal</Button> */}
            <ModalMUI
                sx={styles.ModalMUI}
                open={!!error}
                onClose={handleClose}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
            >
                <Box sx={styles.box} id="errorBlock">
                    <Typography id="modal-modal-title" variant="h6" component="h2">
                        {MESSAGES.defaultTitleMessage}
                    </Typography>
                    <Typography id="modal-modal-description" sx={{ marginY: 2 }}>
                        {error}
                    </Typography>
                    <Button sx={styles.button} variant='contained' color='info' onClick={handleClose}>Понятно</Button>
                </Box>
            </ModalMUI>
            {/* </Container> */}
        </Box>
    )
}

export default observer(Modal)