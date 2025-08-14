import { Box, Container } from "@mui/material"
import { useEffect } from "react"
import { NavLink } from "react-router-dom"
import UserStore from "../../../stores/UserStore"


const Account = () => {
    // const { check } = UserStore

    // useEffect(() => {
    //     check()


    // }, [])

    return (
        <Container maxWidth='ltl' >
            <Box sx={{ display: 'flex', justifyContent: 'center' }}>

                <NavLink id={'button-log-out'} to={'/auth:out'}>выход</NavLink>
            </Box>
        </Container>
    )
}

export default Account