package org.miracle.backend.repositories;

import com.querydsl.core.types.dsl.StringExpression;
import com.querydsl.core.types.dsl.StringPath;
import io.micrometer.common.lang.NonNull;
import io.micrometer.common.lang.NonNullApi;
import org.antlr.v4.runtime.misc.NotNull;
import org.miracle.backend.enteties.Category;
import org.miracle.backend.enteties.Product;
import org.miracle.backend.enteties.QProduct;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.querydsl.QuerydslPredicateExecutor;
import org.springframework.data.querydsl.binding.QuerydslBinderCustomizer;
import org.springframework.data.querydsl.binding.QuerydslBindings;
import org.springframework.data.querydsl.binding.SingleValueBinding;
import org.springframework.data.repository.PagingAndSortingRepository;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;

@Repository
public interface IProductDao extends
        JpaRepository<Product, Long>,
        QuerydslPredicateExecutor<Product>,
        QuerydslBinderCustomizer<QProduct>,
        PagingAndSortingRepository<Product,Long>
{
    // JPQL - запрос
    @Query("SELECT p FROM Product p WHERE p.category.id IN :ids")
    List<Product> findByCategoryIds(@Param("ids") List<Long> categoryIds, Sort sort);

    @Query ("SELECT MIN(p.price) FROM Product p")
    BigDecimal findMinimum ();

    @NonNull
    Page<Product> findAll(@NonNull Pageable pageable);

    Product findProductById(Long id);

    Product findTop1ByOrderByPriceDesc();

    Product findTop1ByOrderByQuantityAsc();

    Product findTop1ByOrderByQuantityDesc();

    Integer countProductsByCategory(Category category);

    // Добавление поддержки запросов query dsl
    // (предварительно нужно сгенерировать тип QProduct командой
    // mvn apt:process или запустить lifecycle task compile)
    @Override
    default public void customize(QuerydslBindings bindings, QProduct root) {
        bindings.bind(String.class)
                .first((SingleValueBinding<StringPath, String>) StringExpression::containsIgnoreCase);
        bindings.excluding(root.image);
    }
}
