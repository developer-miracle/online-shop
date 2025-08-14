// React
import React, {
    useState,
    useEffect
} from 'react'

// @MUI
import {
    Box,
    IconButton,
    SxProps,
    Theme,
    useTheme,
} from '@mui/material'

import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp'

interface Styles {
    [key: string]: SxProps<Theme>
}

interface ScrollToTopProps {
    showBelow: number
}

const ScrollToTop = ({ showBelow }: ScrollToTopProps) => {
    const [flagVisible, setFlagVisible] = useState(showBelow ? false : true)
    const theme = useTheme()


    const handleScroll = () => {
        if (window.scrollY > showBelow) {
            if (!flagVisible) setFlagVisible(true)
        } else {
            setFlagVisible(false)
        }
    }

    const handleClick = () => {
        window['scrollTo']({ top: 0, behavior: 'smooth' })
    }

    const styles: Styles = {
        root: {

        },
        iconButton: {
            // display: flagVisible ? 'flex' : 'none',
            // visibility: flagVisible ? 'visible' : 'hidden',
            opacity: flagVisible ? '1' : '0',
            transition: 'ease-in-out .3s !important',
            color: 'white',
            backgroundColor: `${theme.palette.secondary.main}B3`,
            ':hover': {
                backgroundColor: `${theme.palette.secondary.dark}B3`,
                '@media (hover: none)': {
                    backgroundColor: `${theme.palette.secondary.main}B3`,
                }
            },
            width: '44px',
            height: '44px',
            position: 'fixed',
            zIndex: 1,
            bottom: 10,
            right: 10
        },
        KeyboardArrowUpIcon: {
            // color: 'white'
        }
    }

    useEffect(() => {
        if (90) {
            window.addEventListener('scroll', handleScroll)
            return () => window.removeEventListener('scroll', handleScroll)
        }
    }, [])

    return (
        <IconButton
            sx={styles.iconButton}
            onClick={handleClick}
        >
            <KeyboardArrowUpIcon sx={styles.KeyboardArrowUpIcon} />
        </IconButton>
    )
}

export default ScrollToTop



