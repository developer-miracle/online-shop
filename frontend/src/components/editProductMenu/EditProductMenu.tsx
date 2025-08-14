import React, {
    useEffect
} from 'react'

import { observer } from 'mobx-react'

// @MUI
import {
    Box,
    SxProps,
    Theme,
    useTheme,
    useMediaQuery,
    SwipeableDrawer,
    TextField,
    Container,
    ButtonGroup,
    Button,
    FormControl,
    InputLabel,
    OutlinedInput,
    InputAdornment,
    Select,
    MenuItem,
    SelectChangeEvent,
    Paper,
} from '@mui/material'

// Иконки
import {
    ShoppingCart,
    Done as DoneIcon,
    UploadFile as UploadFileIcon
} from '@mui/icons-material'
// Модели
import RouteModel from '../../models/RouteModel'

// Хранилища
import CommonStore from '../../stores/CommonStore'
import ProductStore from '../../stores/ProductStore'
import CategoryStore from '../../stores/CategoryStore'

// Компоненты
import { NavLink } from 'react-router-dom'
import { computed } from 'mobx'
import { SnackbarProvider, enqueueSnackbar } from 'notistack'

//Разное
import adminpanelImage from '../../assets/base/132019022_1027348067771468_406138382378092941_n.jpg'
import noPhotoImamge from '../../images/no-photo-product.jpg'
import Converter from '../../utils/converter'
import { NumericFormat, NumericFormatProps } from 'react-number-format'

export interface EditProductMenuProps extends React.HTMLAttributes<HTMLDivElement> {

}


interface Styles {
    [key: string]: SxProps<Theme>
}


const formatBytes = (bytes: number, decimals = 2) => {
    if (!+bytes) return '0 Bytes'
    const k = 1024
    const dm = decimals < 0 ? 0 : decimals
    const sizes = ['Байт', 'Килобайт', 'Мегабайт', 'Гигабайт', 'Терабайт', 'Петабайт', 'Экстабайт']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`
}

const EditProductMenu = () => {
    const { editProductMenuVisible, setEditProductMenuVisible } = CommonStore
    const { id, title, description, price, category, image, setImage, setCategory, setTitle, setDescription, setPrice, sendNewProduct } = ProductStore
    const { categories, } = CategoryStore
    const { fetchProductsPage, fetchProductsCount } = ProductStore


    useEffect(() => {

    }, [])

    const styles: Styles = {
        root: {},
    }

    const handleChangeCategory = (event: SelectChangeEvent) => {
        setCategory(event.target.value as string)
    }

    /**
     * Обработчик загрузки изображения
     *
     * @param {React.ChangeEvent<HTMLInputElement>} event
     */
    const handlerFileInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const uploadedFiles = event.target.files
        if (uploadedFiles && uploadedFiles.length > 0) {
            const file = uploadedFiles[0]
            const fileType = file.type
            const allowedTypes = ['image/jpeg', 'image/png']

            if (!allowedTypes.includes(fileType)) {
                enqueueSnackbar(`Тип файла ${fileType} не допускается. Пожалуйста загрузите изображение.`, { variant: 'warning', autoHideDuration: 4000, anchorOrigin: { horizontal: 'center', vertical: 'bottom' } })
                return
            }

            const formatSize = formatBytes(uploadedFiles[0].size)
            if (uploadedFiles[0].size > 600000) {
                enqueueSnackbar(`Размер файла ${formatSize} превышает допускаемый размер (600 Килобайт). Пожалуйста загрузите изображение правильного размера.`, { variant: 'warning', autoHideDuration: 6000, anchorOrigin: { horizontal: 'center', vertical: 'bottom' } })
                return
            }

            Converter.fileToBase64(file)
                .then(result => {
                    setImage(result)
                })
                .catch(err => {
                    console.log(err)
                })
        }
    }

    const handlerChangeTitle = (event: React.ChangeEvent<HTMLInputElement>) => setTitle(event.target.value)

    const handlerChangePrice = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (/^\d*$/.test(event.target.value) && event.target.value.length <= 6) setPrice(event.target.value)
    }

    const handlerChangeDescription = (event: React.ChangeEvent<HTMLInputElement>) => {
        event.target.value.length <= 2000 && setDescription(event.target.value)
    }

    /**
     * Обработчик нажатия на кнопку "Отменить"
    *
    */
    const handlerClose = () => setEditProductMenuVisible(false)

    /**
     * Обработчик нажатия на кнопку "Подтвердить"
     *
     */
    const handlerSubmit = () => {
        if (!title || !description || !price || !category || !image) {
            enqueueSnackbar('Пожалуйста, заполните все поля.', { variant: 'warning', autoHideDuration: 4000, anchorOrigin: { horizontal: 'center', vertical: 'bottom' } })
            return
        }

        if (isNaN(Number(price)) || Number(price) <= 0) {
            enqueueSnackbar('Цена должна быть положительным числом.', { variant: 'warning', autoHideDuration: 4000, anchorOrigin: { horizontal: 'center', vertical: 'bottom' } })
            return
        }

        sendNewProduct().then(
            () => {
                
            }
        
            // () => enqueueSnackbar('Новый продукт успешно загружен.', { variant: 'success', autoHideDuration: 4000, anchorOrigin: { horizontal: 'center', vertical: 'bottom' } })
        )

        setEditProductMenuVisible(false)
    }

    const list = () =>
    (<Container
        sx={{
            paddingY: '1rem',
            display: 'flex',
            flexDirection: 'column',
        }}
        role="presentation"
        maxWidth='ltl'
    >
        <Box>{id ? 'Редактирование' : 'Новый продукт'}</Box>

        <Box>
            <Box sx={{
                display: 'flex',
                flexDirection: 'row',
            }}>
                <Box sx={{
                    display: 'flex',
                    flexDirection: 'column',
                }}>
                    <img id='photo' src={image || noPhotoImamge} alt="add product cake" style={{ height: '300px', width: '300px' }} />
                    <label htmlFor="upload-photo">
                        <input
                            style={{ display: 'none' }}
                            id="upload-photo"
                            name="upload-photo"
                            type="file"
                            onChange={handlerFileInputChange}
                        />
                        <Button
                            sx={{ marginTop: '.4rem', width: '100%' }}
                            startIcon={<UploadFileIcon />}
                            color="primary"
                            variant="contained"
                            component="span">
                            Загрузить
                        </Button>
                    </label>
                </Box>
                <Box sx={{
                    marginLeft: '1rem',
                    display: 'flex',
                    flexDirection: 'column',
                }}>
                    <TextField
                        id='title'
                        value={title}
                        onChange={handlerChangeTitle}
                        label="Название"
                        variant="outlined"
                    />
                    <Box
                        sx={{
                            marginTop: '1rem',
                            display: 'flex',
                            flexDirection: 'row'
                        }}
                    >
                        <FormControl sx={{
                            minWidth: '20rem',
                            marginRight: '1rem',
                        }}
                            fullWidth
                        >
                            <InputLabel htmlFor="category">
                                Категория
                            </InputLabel>
                            <Select
                                // labelId="category"
                                id="category"
                                value={category}
                                label="Категория"
                                onChange={handleChangeCategory}
                            >
                                {categories?.map((category) => (
                                    <MenuItem key={category.id} value={category.id}>{category.name}</MenuItem>
                                ))}

                            </Select>
                        </FormControl>
                        <FormControl sx={{
                            // minWidth: '10rem',
                        }}
                        >
                            <InputLabel
                                htmlFor="price"
                            >
                                Цена
                            </InputLabel>
                            <OutlinedInput

                                id="price"
                                value={price}
                                onChange={handlerChangePrice}
                                startAdornment={
                                    <InputAdornment
                                        position="start"
                                    >
                                        ₽
                                    </InputAdornment>}
                                label="Цена"
                            />
                        </FormControl>
                    </Box>
                    <TextField sx={{
                        marginTop: '1rem',
                    }}
                        id="description"
                        value={description}
                        onChange={handlerChangeDescription}
                        label="Описание"
                        variant="outlined"
                        multiline
                        rows={6}
                    />
                </Box>
            </Box>
            <ButtonGroup sx={{
                marginTop: '1rem',
                justifyContent: 'flex-end'
            }} >
                <Button
                    onClick={() => handlerClose()}
                    variant="outlined"
                    color="info"
                >
                    Отменить
                </Button>

                <Button
                    onClick={() => handlerSubmit()}
                    variant="contained"
                    color="success"
                    endIcon={<DoneIcon />}
                >
                    Подтвердить
                </Button>
            </ButtonGroup>
        </Box>
    </Container>
    )

    return (
        <>
            <SwipeableDrawer
                anchor={'top'}
                open={editProductMenuVisible}
                onClose={() => setEditProductMenuVisible(false)}
                onOpen={() => setEditProductMenuVisible(true)}
            >
                {list()}
            </SwipeableDrawer>
        </>
    )
}

export default observer(EditProductMenu)