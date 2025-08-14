package org.miracle.backend.services;

import jakarta.transaction.Transactional;
import org.miracle.backend.enteties.Category;
import org.miracle.backend.models.CategoryModel;
import org.miracle.backend.models.ResponseModel;
import org.miracle.backend.repositories.ICategoryDao;
import org.miracle.backend.services.interfaces.ICategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
//@Transactional
public class CategoryService implements ICategoryService {
    private final ICategoryDao categoryDao;

    public CategoryService(ICategoryDao categoryDao) {
        this.categoryDao = categoryDao;
    }


    @Override
    public ResponseModel create(CategoryModel categoryModel) {
        Category category =
                Category.builder()
                        .name(categoryModel.getName().trim())
                        .build();
        categoryDao.save(category);
        // Demo Logging
        System.out.println(String.format("Category %s Created", category.getName()));
        return ResponseModel.builder()
                .status(ResponseModel.SUCCESS_STATUS)
                .message(String.format("Category %s Created", category.getName()))
                .build();
    }

    @Override
    public ResponseModel update(CategoryModel categoryModel) {
        Category category =
                Category.builder()
                        .id(categoryModel.getId())
                        .name(categoryModel.getName())
                        .build();
        categoryDao.save(category);
        // Demo Logging
        System.out.println(String.format("Category %s Updated", category.getName()));
        return ResponseModel.builder()
                .status(ResponseModel.SUCCESS_STATUS)
                .message(String.format("Category %s Updated", category.getName()))
                .build();
    }

    @Override
    public ResponseModel getAll() {
        List<Category> categories = categoryDao.findAll(Sort.by("id").descending());
        List<CategoryModel> categoryModels =
                categories.stream().map(c ->
                        CategoryModel.builder()
                                .id(c.getId())
                                .name(c.getName())
                                .build()
                ).collect(Collectors.toList());
        return ResponseModel.builder()
                .status(ResponseModel.SUCCESS_STATUS)
                .data(categoryModels)
                .build();
    }

    @Override
    public ResponseModel delete(Long id) {
        Optional<Category> categoryOptional = categoryDao.findById(id);
        // TODO: добавить проверку, что в данной категории нет товаров
        if (categoryOptional.isPresent()) {
            Category category = categoryOptional.get();
            categoryDao.delete(category);
            return ResponseModel.builder()
                    .status(ResponseModel.SUCCESS_STATUS)
                    .message(String.format("Category %s Deleted", category.getName()))
                    .build();
        } else {
            return ResponseModel.builder()
                    .status(ResponseModel.FAIL_STATUS)
                    .message(String.format("Category %d Not Found", id))
                    .build();
        }
    }
}
