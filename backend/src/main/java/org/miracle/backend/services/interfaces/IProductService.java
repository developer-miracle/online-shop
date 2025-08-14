package org.miracle.backend.services.interfaces;

import org.miracle.backend.models.ProductFilterModel;
import org.miracle.backend.models.ProductModel;
import org.miracle.backend.models.ProductSearchModel;
import org.miracle.backend.models.ResponseModel;

public interface IProductService {
    ResponseModel create(ProductModel productModel);
    ResponseModel update(ProductModel productModel);
    ResponseModel getAll();
    ResponseModel getOne(Long id);
    ResponseModel delete(Long id);
    ResponseModel getFiltered(ProductFilterModel filter);
    ResponseModel search(ProductSearchModel searchModel);

    ResponseModel getPage(Integer page, Integer size);
    ResponseModel getProductsCount();
}
