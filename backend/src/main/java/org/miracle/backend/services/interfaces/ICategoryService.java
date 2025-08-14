package org.miracle.backend.services.interfaces;

import org.miracle.backend.models.CategoryModel;
import org.miracle.backend.models.ResponseModel;

public interface ICategoryService {
    ResponseModel getAll();
    ResponseModel create(CategoryModel categoryModel);
    ResponseModel update(CategoryModel categoryModel);
    ResponseModel delete(Long id);
}
