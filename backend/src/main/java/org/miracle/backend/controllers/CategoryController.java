package org.miracle.backend.controllers;

import org.miracle.backend.enteties.Category;
import org.miracle.backend.models.CategoryModel;
import org.miracle.backend.models.ResponseModel;
import org.miracle.backend.services.CategoryService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class CategoryController {
    private final CategoryService service;

    public CategoryController(CategoryService service) {
        this.service = service;
    }

    @GetMapping("/categories")
    public ResponseEntity<ResponseModel> getAll() {
        return new ResponseEntity<>(service.getAll(), HttpStatus.OK);
    }

    @PostMapping("/categories")
    public ResponseEntity<ResponseModel> create(@RequestBody CategoryModel category) {
        return new ResponseEntity<>(service.create(category), HttpStatus.CREATED);
    }

//    @PatchMapping("/categories/{id}")
//    public ResponseEntity<ResponseModel> update(@PathVariable Long id, @RequestBody CategoryModel category) {
//        category.setId(id);
//        return new ResponseEntity<>(service.update(category), HttpStatus.OK);
//    }

    @DeleteMapping("/categories/{id}")
    public ResponseEntity<ResponseModel> delete(@PathVariable Long id) {
        return new ResponseEntity<>(service.delete(id), HttpStatus.OK);
    }
}
