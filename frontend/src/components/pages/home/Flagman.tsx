import * as React from 'react';
import { useEffect, useState } from 'react'
import useMediaQuery from '@mui/material/useMediaQuery'
import Slider, { Settings } from 'react-slick';
import {
    Box,
    Container,
    Link,
    Typography,
    Grid
} from '@mui/material';

const Flagman = () => {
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

    // const [visibilityHeader, setVisibilityHeader] = useState(true);

    // useEffect(() => {
    //     window.addEventListener("scroll", scrollListener);
    //     return () => {
    //         window.removeEventListener("scroll", scrollListener);
    //     }
    // }, [])

    // function scrollListener() {
    //     if (window.scrollY < 90) {
    //         setVisibilityHeader(true)
    //     } else {
    //         setVisibilityHeader(true) //FIXME: Заменить костыль. Иногда разметка остается неизмененной
    //         setVisibilityHeader(false)
    //     }
    // }

    const settings = {
        dotsClass: 'slick-custom-dots', // slick-dots 
        arrows: false,
        // autoplay: true,
        autoplaySpeed: 5000,
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1
    };

    const image = require('../../../assets/images/slick-1.png')

    const item = <Box sx={{
        display: 'flex!important',
        color: '#fff',
        justifyContent: 'center'
    }}>
        <Box sx={{
            display: 'flex',
            width: '100%',
            justifyContent: sm || md ? 'space-around' : 'space-between',
            flexDirection: sm || md ? 'column-reverse' : 'row',
        }}>
            <Box sx={{
                display: 'flex !important',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                width: !(sm || md || lg) ? 'fit-content' : '100%',
            }}>
                <Box sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    maxWidth: '500px',
                }}>
                    <Typography sx={{
                        fontStyle: 'normal',
                        fontWeight: '600',
                        fontSize: '38px',
                        lineHeight: '40px',
                        textAlign: sm || md ? 'center' : 'left',
                        marginBottom: '8px'
                    }}>
                        Testtesttest
                    </Typography>
                    <Typography sx={{
                        fontStyle: 'normal',
                        fontWeight: '600',
                        fontSize: '18px',
                        lineHeight: '20px',
                        textAlign: sm || md ? 'center' : 'left',
                        marginBottom: '16px'
                    }}>
                        Вкуснейший вариант на небольшую компанию Lorem ipsum dolor sit, amet consectetur adipisicing elit. Deleniti quasi nisi quod saepe corrupti illum deserunt minus quam expedita dolores quibusdam consectetur veniam natus, similique assumenda ducimus cumque? Enim, delectus. Ipsum necessitatibus veritatis praesentium sed hic adipisci dolore. Laborum, reiciendis?
                    </Typography>

                    <Box sx={{
                        display: 'flex',
                        justifyContent: sm || md ? 'center' : 'flex-start'
                    }}>
                        <Link
                            href='/'
                            sx={{
                                textDecoration: 'none !important',
                                width: '175px',
                                color: '#fff !important',
                                display: 'flex',
                                flexDirection: 'row',
                                justifyContent: 'center',
                                alignItems: 'center',
                                padding: '12px !important',
                                border: '1px solid #FFFFFF !important',
                                borderRadius: '15px !important',
                            }}
                        >Купить</Link>
                    </Box>
                </Box>
            </Box>
            <Box sx={{
                minWidth: 'fit-content',
                width: !(sm || md || lg) ? '50%' : '100%',
                display: 'flex',
                justifyContent: 'center',
            }}>
                <img style={{ height: '400px' }} draggable="false" src={image} alt="cake one" />
            </Box>
        </Box>
    </Box >

    return (
        <Grid item smd={12} mdd={12} lgd={12} pad={12} lts={12} ltl={12} fork={12} sx={{
            // marginTop: !(sm || md || lg) && true ? '140px' : '80px',
            // transition: 'ease-in-out .6s !important'
        }}>
            <section
                id='flagman'
                style={{
                    fontFamily: `'Mulish', sans-serif`,
                    paddingBottom: '2px',
                    background: 'linear-gradient(158.72deg, #CFAFFF 0%, #A6C6D1 100%)'
                }}
            >
                <Container maxWidth="ltl">
                    <Box sx={{
                        height: sm ? 'calc(100vh - 80px)' : 'fit-content'
                    }}>
                        <Slider {...settings}>
                            {item}
                            {item}
                            {item}
                            {item}
                        </Slider>
                        {/* <div className='container-cake-firs-section-style'>
                        <img className='cake-firs-section-style-3' src={require('../../../assets/icons/3cakes.png')} alt="" />
                        <img className='cake-firs-section-style' src={require('../../../assets/icons/cake.png')} alt="" />
                    </div> */}
                    </Box>
                </Container>
            </section>
        </Grid>
    )
}

export default Flagman