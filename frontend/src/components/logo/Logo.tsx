// React
import React, {
    useState,
    useEffect
} from 'react'

// @MUI
import {
    Box,
    SxProps,
    Theme,
    Typography,
    useTheme,
} from '@mui/material'

import { NavLink, Link } from 'react-router-dom'
import useMediaQuery from '@mui/material/useMediaQuery'
import CommonStore from '../../stores/CommonStore'

interface LogoProps {

}
// import { styled } from '@mui/system'

const Logo = ({ }: LogoProps) => {
    const { title } = CommonStore
    let modifiedTitle = title.charAt(0).toUpperCase() + title.slice(1)

    const theme = useTheme()
    const smd = useMediaQuery(theme.breakpoints.down('smd'))
    const mdd = useMediaQuery(theme.breakpoints.down('mdd'))
    const lgd = useMediaQuery(theme.breakpoints.down('lgd'))
    const pad = useMediaQuery(theme.breakpoints.down('pad'))
    const lts = useMediaQuery(theme.breakpoints.down('lts'))
    const ltl = useMediaQuery(theme.breakpoints.down('ltl'))
    const fork = useMediaQuery(theme.breakpoints.down('fork'))

    return (
        <Box
            draggable="false"
            sx={{
                userSelect: 'none',
                position: 'absolute',
                right: '50%',
                transform: 'translateX(50%)',
                display: 'flex',
                flexDirection: 'row',
                top: '4px',
                WebkitTapHighlightColor: 'rgba(0,0,0,0)',

            }}>
            <NavLink draggable="false" to='/' style={{ outline: 'none', }}>
                <img style={{ width: '45px' }} src={require('../../assets/icons/logo.png')} alt="logo cake" />
            </NavLink>
            <Typography
                draggable="false"
                variant="h6"
                noWrap
                component="div"
                sx={{
                    // height: '50px',
                    display: (smd || mdd || lgd || pad || lts) ? 'none' : 'flex',
                    fontFamily: 'inherit',
                    fontWeight: 900,
                    letterSpacing: '.3rem',
                    textDecoration: 'none',
                    fontSize: 'xx-large',
                    alignSelf: 'baseline'
                }}
            >
                <Link draggable="false" to='/' style={styles.link}>{modifiedTitle}</Link>
            </Typography>
        </Box >
    )
}

export default Logo

interface Styles {
    [key: string]: SxProps<Theme>
}

const styles = {
    link: {
        marginLeft: '20px',
        color: 'rgb(44, 44, 44)',
        textDecoration: 'none',
        fontFamily: 'Oswald, sans-serif',
        // fontOpticalSizing: 'auto',
        fontWeight: 700,
        fontStyle: 'normal',
    }
}

const stylessx: Styles = {
    root: {

    },
}
