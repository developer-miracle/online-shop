import * as React from 'react';
import Grid from '@mui/material/Grid'
import './Home.css'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider, { Settings } from 'react-slick';
import { Box, Container, Link } from '@mui/material';
import Button, { ButtonProps } from '@mui/material/Button';
import { styled } from '@mui/material/styles';
import { useEffect, useState } from 'react'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import { CardActionArea } from '@mui/material';
import { width } from '@mui/system';
import useMediaQuery from '@mui/material/useMediaQuery'

// Components
import Flagman from './Flagman'
import MostPopular from './MostPopular'


//FIXME: удалить после завершения верстки
const back = {
    // background: '#999'
}

export default function Home() {

    return (
        <Grid container >
            {/* flagman */}
            {/* <Flagman /> */}
            {/* most-popular */}
            {/* <MostPopular /> */}
            {/* delimiter */}
            <div style={{
                marginTop: '20px',
                width: '100%',
                borderBottom: '1px solid #F4F4F4',
            }} />

            {/*  */}
            <Grid item smd={12} mdd={12} lgd={12} pad={12} lts={12} ltl={12} fork={12} style={back}>
                <section>
                    <Container maxWidth="ltl">
                        <h2>Что - то еще</h2>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Labore corporis nostrum, magnam sed vel cum aspernatur illo ex vero similique dolores nam amet porro. Accusantium sed praesentium voluptas, labore quasi, ex reprehenderit dolorum saepe veritatis sit atque molestias cumque consectetur.</p>
                    </Container>
                </section>
            </Grid>

        </Grid>
    )
}