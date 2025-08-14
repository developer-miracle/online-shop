package org.miracle.backend.repositories.criteria;


import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

/* Структура шага поискового запроса query dsl */
@Getter
@Setter
@AllArgsConstructor
public class SearchCriteria {
    private String key; // Имя поля сущности
    private String operation; // Знак операции
    private Object value; // Значение для сравнения со значением поля сущности
}
