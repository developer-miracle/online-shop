//React
import React, { useEffect } from 'react'
import { observer } from 'mobx-react'

//@‌MUI
import {
  Box,
  SxProps,
  Theme,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TableSortLabel,
  Paper,
  Button,
  ButtonGroup,
  CircularProgress
} from '@mui/material'

// Иконки
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import AddIcon from '@mui/icons-material/Add'

// Модели
import ProductModel from '../../models/ProductModel'

// Хранилища
import CommonStore from '../../stores/CommonStore'
import ProductStore from '../../stores/ProductStore'
import CategoryStore from '../../stores/CategoryStore'

// Компоненты
import { visuallyHidden } from '@mui/utils'

export interface ProductListProps
  extends React.HTMLAttributes<HTMLDivElement> { }

interface Styles {
  [key: string]: SxProps<Theme>
}

function descendingComparator<T>(a: T, b: T, orderBy: keyof T) {
  if (b[orderBy] < a[orderBy]) {
    return -1
  }
  if (b[orderBy] > a[orderBy]) {
    return 1
  }
  return 0
}

type Order = 'asc' | 'desc'

function getComparator<Key extends keyof any>(
  order: Order,
  orderBy: Key,
): (
  a: { [key in Key]: number | string },
  b: { [key in Key]: number | string },
) => number {
  return order === 'desc'
    ? (a, b) => descendingComparator(a, b, orderBy)
    : (a, b) => -descendingComparator(a, b, orderBy);
}

function stableSort<T>(array: readonly T[], comparator: (a: T, b: T) => number) {
  const stabilizedThis = array.map((el, index) => [el, index] as [T, number]);
  stabilizedThis.sort((a, b) => {
    const order = comparator(a[0], b[0]);
    if (order !== 0) {
      return order;
    }
    return a[1] - b[1];
  });
  return stabilizedThis.map((el) => el[0]);
}

interface HeadCell {
  disablePadding: boolean
  id: keyof ProductModel
  label: string
  align: 'right' | 'left' | 'center'
}

const headCells: readonly HeadCell[] = [
  {
    id: 'creationTime',
    align: 'left',
    disablePadding: false,
    label: 'Дата добавления',
  },
  {
    id: 'title',
    align: 'left',
    disablePadding: false,
    label: 'Название',
  },
  {
    id: 'image',
    align: 'center',
    disablePadding: true,
    label: 'Изображение',
  },
  {
    id: 'price',
    align: 'right',
    disablePadding: false,
    label: 'Цена (руб.)',
  },
  // {
  //   id: 'quantity',
  // align: 'left',
  //   disablePadding: false,
  //   label: 'Количество',
  // },
  {
    id: 'categoryId',
    align: 'left',
    disablePadding: false,
    label: 'Категория',
  },
  {
    id: 'description',
    align: 'left',
    disablePadding: false,
    label: 'Описание',
  }
]

interface EnhancedTableProps {
  // numSelected: number
  onRequestSort: (event: React.MouseEvent<unknown>, property: keyof ProductModel) => void
  order: Order
  orderBy: string
}

function EnhancedTableHead(props: EnhancedTableProps) {
  const { setEditProductMenuVisible } = CommonStore
  const { order, orderBy, onRequestSort } =
    props
  const createSortHandler =
    (property: keyof ProductModel) => (event: React.MouseEvent<unknown>) => {
      onRequestSort(event, property)
    }

  const addHandler = () => setEditProductMenuVisible(true)

  return (
    <TableHead>
      <TableRow>
        {headCells.map((headCell) => (
          <TableCell
            key={headCell.id}
            align={headCell.align}
            padding={headCell.disablePadding ? 'none' : 'normal'}
            sortDirection={orderBy === headCell.id ? order : false}
          >
            <TableSortLabel
              active={orderBy === headCell.id}
              direction={orderBy === headCell.id ? order : 'asc'}
              onClick={createSortHandler(headCell.id)}
            >
              {headCell.label}
              {orderBy === headCell.id ? (
                <Box component="span" sx={visuallyHidden}>
                  {order === 'desc' ? 'sorted descending' : 'sorted ascending'}
                </Box>
              ) : null}
            </TableSortLabel>
          </TableCell>
        ))}
        <TableCell sx={{ padding: 0 }}>
          <Button
            startIcon={<AddIcon />}
            onClick={() => addHandler()}
            size={'small'}
            variant='contained'
            color='success'
            sx={{
              width: '100%',
              padding: '4px',
            }}>
            Добавить
          </Button>
        </TableCell>
      </TableRow>
    </TableHead >
  )
}

const ProductList = () => {
  const { rowsPerPageAdminProductMenu, setRowsPerPageAdminProductMenu } = CommonStore
  const { fetchCategoriesAndProducts, products, productsCount } = ProductStore
  const { categories } = CategoryStore
  const [order, setOrder] = React.useState<Order>('desc')
  const [orderBy, setOrderBy] = React.useState<keyof ProductModel>('creationTime')
  const [page, setPage] = React.useState(0)
  // const [rowsPerPage, setRowsPerPage] = React.useState(5)

  // const theme = useTheme()

  useEffect(() => {
  }, [])

  useEffect(() => {
    fetchCategoriesAndProducts(page, rowsPerPageAdminProductMenu)
  }, [fetchCategoriesAndProducts, page, rowsPerPageAdminProductMenu])


  const styles: Styles = {
    root: {},
    buttons: {
      height: '100%',
      width: '100%',
      p: 0,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'column',
    },
    button: {
      width: '100%',
      padding: '4px',
    },
    itemText: {
      textWrap: 'nowrap',
      width: '300px',
      overflow: 'hidden',
    },
    description: {
      width: '300px',
      position: 'relative',
      ':after': {
        content: "''",
        textAlign: 'right',
        position: 'absolute',
        bottom: 0,
        right: 0,
        width: '100%',
        height: '100%',
        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0), #F8F8F8)',
        pointerEvents: 'none',

      }
    }
  }

  const handleRequestSort = (
    event: React.MouseEvent<unknown>,
    property: keyof ProductModel,
  ) => {
    const isAsc = orderBy === property && order === 'asc'
    setOrder(isAsc ? 'desc' : 'asc')
    setOrderBy(property)
  }

  const handleClick = (event: React.MouseEvent<unknown>, id: Uint8Array | string | number) => {
    console.log(event, id)
  }

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage)
  }

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPageAdminProductMenu(parseInt(event.target.value, 10))
    setPage(0)
  }

  const len: number = products?.length as number

  const emptyRows = page > 0 ? rowsPerPageAdminProductMenu - len : 0

  const sortedRows = React.useMemo(
    () =>
      stableSort(products, getComparator(order, orderBy)),
    [products, order, orderBy],
  )

  const editHandler = (event: React.MouseEvent<HTMLButtonElement>, id: number) => {
    console.log(event, id)
  }

  const deleteHandler = (event: React.MouseEvent<HTMLButtonElement>, id: number) => {
    console.log(event, id)
  }

  return (
    <Box sx={{ width: '100%' }}>
      <Paper sx={{ width: '100%', mb: 2 }}>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={productsCount}
          rowsPerPage={rowsPerPageAdminProductMenu}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
        <TableContainer>
          <Table
            sx={{
              minWidth: 750,
            }}
            aria-labelledby="tableTitle"
            size={'medium'}
          >
            <EnhancedTableHead
              order={order}
              orderBy={orderBy}
              onRequestSort={handleRequestSort}
            />
            <TableBody>
              {sortedRows?.map((row, index) => {
                const labelId = `enhanced-table-checkbox-${index}`
                return (
                  <TableRow
                    key={index}
                    hover
                    onClick={(event) => handleClick(event, row.id)}
                    role="contentinfo"
                    tabIndex={-1}
                    sx={{
                      height: '120px',
                      ':hover': {
                        backgroundColor: '#f8f8f8!important',
                      }
                    }}
                  >
                    <TableCell
                      component="th"
                      id={labelId}
                      scope="row"
                      padding="normal"
                    >
                      {row.creationTime}
                    </TableCell>
                    <TableCell
                      component="th"
                      id={labelId}
                      scope="row"
                      padding="normal"
                    >
                      {row.title}
                    </TableCell>
                    <TableCell align="center" sx={{
                      p: 0,
                    }}>
                      <img
                        // srcSet={`${item.img}?w=164&h=164&fit=crop&auto=format&dpr=2 2x`}
                        src={row.image}
                        style={{
                          height: '160px',
                          width: '160px'
                        }}
                        alt={row.title + ' image'}
                        loading="lazy"
                      />
                    </TableCell>
                    <TableCell align="right">{row.price} ₽</TableCell>
                    {/* <TableCell align="right">{row.quantity}</TableCell> */}
                    <TableCell align="left">
                      {
                        categories?.find(category => category.id === row.categoryId)?.name
                      }
                    </TableCell>
                    <TableCell align="right" sx={styles.description}>
                      <Box component={'p'} sx={styles.itemText}>
                        {row.description}
                      </Box>
                    </TableCell>
                    <TableCell align="right" sx={{ height: 'inherit', padding: 0 }}>
                      <ButtonGroup
                        orientation='vertical'
                        sx={styles.buttons}
                      >
                        <Button
                          onClick={event => editHandler(event, row.id)}
                          size={'small'}
                          variant='contained'
                          startIcon={<EditIcon />}
                          color='info'
                          sx={styles.button}
                        >
                          Редактировать
                        </Button>
                        <Button
                          onClick={event => deleteHandler(event, row.id)}
                          size={'small'}
                          variant='contained'
                          startIcon={<DeleteIcon />}
                          color='error'
                          sx={styles.button}
                        >
                          Удалить
                        </Button>
                      </ButtonGroup>
                    </TableCell>
                  </TableRow>
                )
              })}
              {emptyRows > 0 && (
                <TableRow
                  style={{
                    height: (120) * emptyRows,
                  }}
                >
                  <TableCell colSpan={6} />
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={productsCount}
          rowsPerPage={rowsPerPageAdminProductMenu}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Paper>
    </Box >
  )
}

export default observer(ProductList)
