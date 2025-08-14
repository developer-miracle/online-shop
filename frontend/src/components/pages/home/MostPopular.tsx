import * as React from 'react';
import { useEffect, useState } from 'react'
import useMediaQuery from '@mui/material/useMediaQuery'
import Slider, { Settings } from 'react-slick';
import { styled } from '@mui/material/styles';
import Button, { ButtonProps } from '@mui/material/Button';
import {
    Box,
    Container,
    Typography,
    Grid,
    Card,
    CardActionArea,
    CardMedia,
    CardContent,
} from '@mui/material';

const image = require('../../../assets/images/slick-1.png');
const image2 = require('../../../assets/images/slick-2.png');


const MostPopular = () => {
    // Медиа запросы @mui
    // xs, extra-small: 0px
    // sm, small: 600px
    // md, medium: 960px
    // lg, large: 1280px
    // xl, extra-large: 1920px

    const sm = useMediaQuery('(max-width: 600px)');
    const md = useMediaQuery('(min-width: 601px) and (max-width: 960px)');
    const lg = useMediaQuery('(min-width: 961px) and (max-width: 1280px)');
    const xl = useMediaQuery('(min-width: 1281px) and (max-width: 1920px)');
    const mt = useMediaQuery('(min-width: 1921px)'); // mt - more than (больше чем)

    let size = 0;
    if ((!sm && !md && !lg && !xl && !mt) || (sm && md && lg && xl && mt)) size = 0
    else if (sm && !md && !lg && !xl && !mt) size = 1
    else if (!sm && md && !lg && !xl && !mt) size = 2
    else if (!sm && !md && lg && !xl && !mt) size = 3
    else if (!sm && !md && !lg && xl && !mt) size = 4
    else if (!sm && !md && !lg && !xl && mt) size = 4

    const [visibilityHeader, setVisibilityHeader] = useState(true);

    useEffect(() => {
        window.addEventListener("scroll", scrollListener);
        return () => {
            window.removeEventListener("scroll", scrollListener);
        }
    }, [])

    function scrollListener() {
        if (window.scrollY < 90) {
            setVisibilityHeader(true)
        } else {
            setVisibilityHeader(true) //FIXME: Заменить костыль. Иногда разметка остается неизмененной
            setVisibilityHeader(false)
        }
    }

    const settings = {
        // dotsClass: 'slick-custom-dots', // slick-dots 
        arrows: false,
        autoplay: false,
        autoplaySpeed: 5000,
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: size,
        slidesToScroll: 1,
        slidesPerRow: 1,
        vertical: false,
    };

    const ColorButton = styled(Button)<ButtonProps>(({ theme }) => ({
        fontFamily: "'Mulish', sans-serif",
        color: 'rgba(73, 171, 181, 1)',
        fontStyle: 'normal',
        fontWeight: '400',
        fontSize: '16px',
        lineHeight: '140%',
        textTransform: 'none',
        width: '246px',
        height: '54px',
        borderRadius: '15px',
        backgroundColor: '#fff',
        border: '1px solid rgba(73, 171, 181, 1)!important',
        boxShadow: 'none',
        '&:hover': {
            boxShadow: 'none',
            backgroundColor: 'rgba(25, 118, 210, 0.04)',
        },
    }));

    const buttonStyle = {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '13px',
        gap: '10px',
        width: '54px',
        height: '54px',
        minWidth: '54px !important',
        background: '#FFFFFF',
        border: '1px solid rgba(73, 171, 181, 1)!important',
        borderRadius: '15px !important',
        marginRight: '15px !important',
        /* borderImageSource: 'linear-gradient(90deg, #21A5B5 0%, #71B2B4 100%) !important', */
        /* borderColor: 'linear-gradient(90deg, #21A5B5 0%, #71B2B4 100%) !important', */
        /* borderImageSource: 'linear-gradient(to left, #743ad5, #d53a9d) !important', */
    }

    const buttonArrowPrev = <Button onClick={() => { }} sx={buttonStyle}><img src={require('../../../assets/icons/vector-left.png')} alt="" /></Button>
    const buttonArrowNext = <Button onClick={() => { }} sx={buttonStyle}><img src={require('../../../assets/icons/vector-right.png')} alt="" /></Button>

    const card1 =
        <Card sx={{ boxShadow: 'none', boxSizing: 'border-box' }}>
            <CardActionArea>
                <CardMedia
                    sx={{ width: '99%', height: '100%', background: '#F8F8F8' }}
                    component="img"
                    height="600"
                    image={image}
                    alt="green iguana"
                />
                <CardContent sx={{ fontFamily: "'Mulish', sans-serif", color: '#2C2C2C' }}>
                    <Typography gutterBottom variant="h5" component="div">
                        6 000 руб.
                    </Typography>
                    <Typography variant="body1" >
                        Бисквит в кляре
                    </Typography>
                    <Typography variant="body1">
                        [ 2 кг ] [ 3 кг] [ 4 кг ]
                    </Typography>
                </CardContent>
            </CardActionArea>
        </Card>

    const card2 =
        <Card sx={{ boxShadow: 'none', boxSizing: 'border-box', }}>
            <CardActionArea>
                <CardMedia
                    sx={{ width: '99%', height: '100%', background: '#F8F8F8' }}
                    component="img"
                    height="600"
                    image={image2}
                    alt="green iguana"
                />
                <CardContent sx={{ fontFamily: "'Mulish', sans-serif", color: '#2C2C2C' }}>
                    <Typography gutterBottom variant="h5" component="div">
                        6 000 руб.
                    </Typography>
                    <Typography variant="body1" >
                        Бисквит в кляре
                    </Typography>
                    <Typography variant="body1">
                        [ 2 кг ] [ 3 кг] [ 4 кг ]
                    </Typography>
                </CardContent>
            </CardActionArea>
        </Card>

    return (
        <Grid item smd={12} mdd={12} lgd={12} pad={12} lts={12} ltl={12} fork={12} style={{ zIndex: 0 }}>
            <section id="most-popular" style={{ fontFamily: `'Mulish', sans-serif` }}>
                <Container maxWidth="ltl">

                    {/* buttons */}
                    <Box sx={{ marginTop: '40px', width: '100%', height: 'fit-content', /* FIXME: delete after develop -> */ backgroundColor: 'white' }}>
                        <Box sx={{
                            display: 'flex',
                            flexDirection: sm || md ? 'column' : 'row',
                            justifyContent: 'space-between',
                            alignItems: 'center'
                        }}>
                            <Box sx={{
                                display: 'flex',
                                flexDirection: 'column',
                                // paddingBottom: '40px'
                            }}>
                                <span style={{
                                    fontStyle: 'normal',
                                    fontWeight: '600',
                                    fontSize: '22px',
                                    lineHeight: '40px',
                                    color: '#2C2C2C',
                                    textAlign: sm || md ? 'center' : 'left',
                                }}>Самые популярные торты</span>
                                <span style={{
                                    fontStyle: 'normal',
                                    fontWeight: '400',
                                    fontSize: '20px',
                                    lineHeight: '140%',
                                    color: '#444444',
                                    textAlign: sm || md ? 'center' : 'left'
                                }}>тo что выбирают наши прекрасные клиенты</span>
                            </Box>

                        </Box>
                    </Box>
                    {/* catalog cakes */}
                    <Box sx={{ marginTop: '40px' }}>
                        <Slider {...settings}>
                            {card1}
                            {card2}
                            {card1}
                            {card2}
                            {card1}
                            {card2}
                            {card1}
                            {card2}
                        </Slider>
                    </Box>

                    <Box sx={{
                        display: 'flex',
                        flexDirection: sm ? 'column-reverse' : 'row',
                        alignItems: 'center'
                    }}>
                        <Box sx={{
                            display: 'flex',
                            // marginRight: '45px'
                        }}>
                            {buttonArrowPrev}
                            {buttonArrowNext}
                        </Box>
                        <ColorButton sx={{
                            marginBottom: sm ? '16px' : '0'
                        }} variant="contained">Смотреть весь каталог</ColorButton>
                    </Box>

                </Container>
            </section>
        </Grid>
    )
}

export default MostPopular