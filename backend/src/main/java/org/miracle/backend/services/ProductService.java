package org.miracle.backend.services;

import com.querydsl.core.types.dsl.BooleanExpression;
//import jakarta.transaction.Transactional;
import org.hibernate.annotations.SortNatural;
import org.miracle.backend.enteties.Category;
import org.miracle.backend.enteties.Product;
import org.miracle.backend.models.*;
import org.miracle.backend.repositories.ICategoryDao;
import org.miracle.backend.repositories.IProductDao;
import org.miracle.backend.repositories.predicate.ProductPredicatesBuilder;
import org.miracle.backend.services.interfaces.IProductService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import java.sql.Date;
import javax.transaction.Transactional;
import java.sql.Timestamp;
import java.util.*;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

@Service
@Transactional
public class ProductService implements IProductService {
    private final IProductDao productDao;
    private final ICategoryDao categoryDao;

    public ProductService(IProductDao productDao, ICategoryDao categoryDao) {
        this.productDao = productDao;
        this.categoryDao = categoryDao;
    }

    @Override
    public ResponseModel create(ProductModel productModel) {
        Optional<Category> categoryOptional = categoryDao.findById(productModel.getCategoryId());
        if (categoryOptional.isPresent()) {
            Product product = Product.builder()
                    .name(productModel.getTitle())
                    .description(productModel.getDescription())
                    .price(productModel.getPrice())
                    .quantity(1)
                    .creationTimestamp(new Timestamp(System.currentTimeMillis()))
                    .image(productModel.getImage())
                    .category(categoryOptional.get())
                    .build();
            productDao.save(product);
            return ResponseModel.builder()
                    .status(ResponseModel.SUCCESS_STATUS)
                    .message(String.format("Product %s Created", product.getName()))
                    .build();
        } else {
            return ResponseModel.builder()
                    .status(ResponseModel.FAIL_STATUS)
                    .message(String.format("Category #%d Not Found", productModel.getCategoryId()))
                    .build();
        }
    }

    @Override
    public ResponseModel update(ProductModel productModel) {
        Optional<Category> categoryOptional = categoryDao.findById(productModel.getCategoryId());
        if (categoryOptional.isPresent()) {
            Product product = Product.builder()
                    .id(productModel.getId())
                    .name(productModel.getTitle())
                    .description(productModel.getDescription())
                    .price(productModel.getPrice())
                    .quantity(productModel.getQuantity())
                    .image(productModel.getImage())
                    .category(categoryOptional.get())
                    .build();
            productDao.save(product);
            return ResponseModel.builder()
                    .status(ResponseModel.SUCCESS_STATUS)
                    .message(String.format("Product %s Updated", product.getName()))
                    .build();
        } else {
            return ResponseModel.builder()
                    .status(ResponseModel.FAIL_STATUS)
                    .message(String.format("Category #%d Not Found", productModel.getCategoryId()))
                    .build();
        }
    }

    @Override
    public ResponseModel getAll() {
        List<Product> products = productDao.findAll(Sort.by("id").descending());
        List<ProductModel> productModels =
                products.stream()
                        .map(product ->
                                ProductModel.builder()
                                        .id(product.getId())
                                        .title(product.getName())
                                        .description(product.getDescription())
                                        .quantity(product.getQuantity())
                                        .price(product.getPrice())
                                        .image(product.getImage())
                                        .category(
                                                CategoryModel.builder()
                                                        .id(product.getCategory().getId())
                                                        .name(product.getCategory().getName())
                                                        .build()
                                        )
                                        .build()
                        ).collect(Collectors.toList());
        return ResponseModel.builder()
                .status(ResponseModel.SUCCESS_STATUS)
                .data(productModels)
                .build();
    }

    @Override
    public ResponseModel getOne(Long id) {
        Product product = productDao.findProductById(id);
        ProductModel productModel = ProductModel.builder()
                .id(product.getId())
                .title(product.getName())
                .description(product.getDescription())
                .price(product.getPrice())
                .quantity(product.getQuantity())
                .image(product.getImage())
                .category(
                        CategoryModel.builder()
                                .id(product.getCategory().getId())
                                .name(product.getCategory().getName())
                                .build()
                )
                .build();
        return ResponseModel.builder()
                .status(ResponseModel.SUCCESS_STATUS)
                .data(productModel)
                .build();
    }

    @Override
    public ResponseModel delete(Long id) {
        Optional<Product> productOptional = productDao.findById(id);
        if (productOptional.isPresent()) {
            Product product = productOptional.get();
            productDao.delete(product);
            return ResponseModel.builder()
                    .status(ResponseModel.SUCCESS_STATUS)
                    .message(String.format("Product %s Deleted", product.getName()))
                    .build();
        } else {
            return ResponseModel.builder()
                    .status(ResponseModel.FAIL_STATUS)
                    .message(String.format("Product #%d Not Found", id))
                    .build();
        }
    }

    @Override
    public ResponseModel getFiltered(ProductFilterModel filter) {
        List<Product> products =
                productDao.findByCategoryIds(
                        filter.categories,
                        Sort.by(filter.sortingDirection, filter.orderBy)
                );
        return getResponseModelFromEntities(products);
    }

    public ResponseModel getProductsPriceBounds() {
        Map<String, Integer> maxAndMin = new LinkedHashMap<>();
        maxAndMin.put("min", productDao.findMinimum().intValue());
        maxAndMin.put("max", productDao.findTop1ByOrderByPriceDesc().getPrice().intValue());
        return ResponseModel.builder()
                .status(ResponseModel.SUCCESS_STATUS)
                .data(maxAndMin)
                .build();
    }

    public ResponseModel getProductsQuantityBounds() {
        Map<String, Integer> maxAndMin = new LinkedHashMap<>();
        maxAndMin.put("min", productDao.findTop1ByOrderByQuantityAsc().getQuantity());
        maxAndMin.put("max", productDao.findTop1ByOrderByQuantityDesc().getQuantity());
        return ResponseModel.builder()
                .status(ResponseModel.SUCCESS_STATUS)
                .data(maxAndMin)
                .build();
    }

    // Приводит сущность к виду модели ответа
    private ResponseModel getResponseModelFromEntities(List<Product> products) {
        List<ProductModel> productModels =
                products.stream()
                        .map((p)->
                                ProductModel.builder()
                                        .id(p.getId())
                                        .title(p.getName())
                                        .description(p.getDescription())
                                        .price(p.getPrice())
                                        .quantity(p.getQuantity())
                                        .image(p.getImage())
                                        .category(
                                                CategoryModel.builder()
                                                        .id(p.getCategory().getId())
                                                        .name(p.getCategory().getName())
                                                        .build()
                                        )
                                        .build()
                        )
                        .collect(Collectors.toList());
        return ResponseModel.builder()
                .status(ResponseModel.SUCCESS_STATUS)
                .data(productModels)
                .build();
    }

    // Поиск отфильтрованного и отсортированного списка товаров
    // на основе запросов query dsl
    @Override
    public ResponseModel search(ProductSearchModel searchModel) {
        List<Product> products = null;
        if (searchModel.searchString != null && !searchModel.searchString.isEmpty()) {
            ProductPredicatesBuilder builder = new ProductPredicatesBuilder();
            // Разбиение значения http-параметра search
            // на отдельные выражения условий фильтрации
            Pattern pattern = Pattern.compile("([\\w]+?)(:|<|>|<:|>:)([\\w\\]\\[\\,]+?);");
            Matcher matcher = pattern.matcher(searchModel.searchString + ";");
            while (matcher.find()) {
                builder.with(matcher.group(1), matcher.group(2), matcher.group(3));
            }
            BooleanExpression expression = builder.build();
            // Выполнение sql-запроса к БД
            // с набором условий фильтрации
            // и с указанием имени поля и направления сортировки
            products =
                    (List<Product>) productDao.findAll(
                            expression,
                            Sort.by(
                                    searchModel.sortingDirection,
                                    searchModel.orderBy
                            )
                    );
        } else {
            products =
                    productDao.findAll(
                            Sort.by(
                                    searchModel.sortingDirection,
                                    searchModel.orderBy
                            )
                    );
        }
        return getResponseModelFromEntities(products);
    }

    @Override
    public ResponseModel getPage(Integer page, Integer size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("creationTimestamp").descending());

        Page<Product> products = productDao.findAll(pageable);
        List<ProductModel> productModels = products.stream().map(product ->
                ProductModel.builder()
                        .id(product.getId())
                        .title(product.getName())
                        .description(product.getDescription())
                        .quantity(product.getQuantity())
                        .price(product.getPrice())
                        .image(product.getImage())
                        .creationTime(product.getCreationTimestamp().toString())
                        .categoryId(product.getCategory().getId())
//                        .category(
//                                CategoryModel.builder()
//                                        .id(product.getCategory().getId())
//                                        .name(product.getCategory().getName())
//                                        .build()
//                        )
                        .build()
        ).collect(Collectors.toList());
        return ResponseModel.builder()
                .status(ResponseModel.SUCCESS_STATUS)
                .data(productModels)
                .build();
    }

    @Override
    public ResponseModel getProductsCount() {
        Long count = productDao.count();
        return ResponseModel.builder()
                .status(ResponseModel.SUCCESS_STATUS)
                .data(count)
                .build();
    }
}
