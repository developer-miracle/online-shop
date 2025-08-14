// Хранилища
import CommonStore from '../../stores/CommonStore'

//@‌MUI
import {
    Box,
    Container,
    SxProps,
    Theme,
    useTheme,
    useMediaQuery,
    Grid,
    styled,
    Paper
} from '@mui/material'

const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: '#fff',
    ...theme.typography.body2,
    padding: theme.spacing(1),
    textAlign: 'center',
    color: (theme).palette.text.secondary,
    ...(theme.palette.mode === 'dark' && {
        backgroundColor: '#1A2027',
    }),
}));

const SizeChart = () => {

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




    return <>
        
        

        
           



        {zero ? '' : '0'}
        -
        {smd ? '' : '321'}
        -
        {mdd ? '' : '376'}
        -
        {lgd ? '' : '426'}
        -
        {pad ? '' : '769'}
        -
        {lts ? '' : '1025'}
        -
        {ltl ? '' : '1441'}
        -
        {fork ? '' : '2561'}

        <br></br>
        <br></br>
    
        <Grid container>
            <Grid zero={12} smd={6} mdd={4} lgd={3} pad={2} lts={1} ltl={1} fork={1}>
                <Item>Item</Item>
            </Grid>
            <Grid zero={12} smd={6} mdd={4} lgd={3} pad={2} lts={1} ltl={1} fork={1}>
                <Item>Item</Item>
            </Grid>
            <Grid zero={12} smd={6} mdd={4} lgd={3} pad={2} lts={1} ltl={1} fork={1}>
                <Item>Item</Item>
            </Grid>
            <Grid zero={12} smd={6} mdd={4} lgd={3} pad={2} lts={1} ltl={1} fork={1}>
                <Item>Item</Item>
            </Grid>
            <Grid zero={12} smd={6} mdd={4} lgd={3} pad={2} lts={1} ltl={1} fork={1}>
                <Item>Item</Item>
            </Grid>
            <Grid zero={12} smd={6} mdd={4} lgd={3} pad={2} lts={1} ltl={1} fork={1}>
                <Item>Item</Item>
            </Grid>
            <Grid zero={12} smd={6} mdd={4} lgd={3} pad={2} lts={1} ltl={1} fork={1}>
                <Item>Item</Item>
            </Grid>
            <Grid zero={12} smd={6} mdd={4} lgd={3} pad={2} lts={1} ltl={1} fork={1}>
                <Item>Item</Item>
            </Grid>
            <Grid zero={12} smd={6} mdd={4} lgd={3} pad={2} lts={1} ltl={1} fork={1}>
                <Item>Item</Item>
            </Grid>
            <Grid zero={12} smd={6} mdd={4} lgd={3} pad={2} lts={1} ltl={1} fork={1}>
                <Item>Item</Item>
            </Grid>
            <Grid zero={12} smd={6} mdd={4} lgd={3} pad={2} lts={1} ltl={1} fork={1}>
                <Item>Item</Item>
            </Grid>
            <Grid zero={12} smd={6} mdd={4} lgd={3} pad={2} lts={1} ltl={1} fork={1}>
                <Item>Item</Item>
            </Grid>
            
        </Grid>
        
    </>
}

export default SizeChart
