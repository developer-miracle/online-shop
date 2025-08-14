package org.miracle.backend.controllers;

import jakarta.servlet.http.HttpSession;
import org.miracle.backend.models.ResponseModel;
import org.miracle.backend.models.RoleModel;
import org.miracle.backend.models.UserModel;
import org.miracle.backend.services.interfaces.IAuthService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.annotation.Secured;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Locale;

// Все данные десериализуются из JSON в Java и при return из Java в JSON
@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final IAuthService authService;

    public AuthController(IAuthService authService) {
        this.authService = authService;
    }

    @Secured("ROLE_ADMIN")
    @GetMapping("/admin/roles")
    public ResponseEntity<ResponseModel> getRoles() {
        ResponseModel responseModel = authService.getRoles();
        HttpStatus httpStatus;
        if (responseModel.getStatus().equals(ResponseModel.SUCCESS_STATUS)) {
            httpStatus = HttpStatus.OK;
        } else {
            httpStatus = HttpStatus.BAD_GATEWAY;
        }
        return new ResponseEntity<>(responseModel, httpStatus);
    }

    @GetMapping("/admin/roles/{id}/users")
    public ResponseEntity<ResponseModel> getUsersByRole(@PathVariable Long id) {
        ResponseModel responseModel = authService.getRoleUsers(id);
        return new ResponseEntity<>(responseModel, (responseModel.getData() != null)
                ? HttpStatus.OK
                : HttpStatus.NOT_FOUND
        );
    }

    @Secured("ROLE_ADMIN")
    @PostMapping("admin/roles")
    public ResponseEntity<ResponseModel> createRole(@RequestBody RoleModel roleModel) {
        ResponseModel responseModel = authService.createRole(roleModel);
        HttpStatus httpStatus;
        if (responseModel.getStatus().equals(ResponseModel.SUCCESS_STATUS)) {
            httpStatus = HttpStatus.CREATED;
        } else if (responseModel.getMessage().equals("This name is already taken")) {
            httpStatus = HttpStatus.CONFLICT;
        } else {
            httpStatus = HttpStatus.BAD_GATEWAY;
        }
        return new ResponseEntity<>(responseModel, httpStatus);
    }

    @PatchMapping(value = "/users/{id}/make-admin")
    public ResponseEntity<ResponseModel> makeUserAdmin(@PathVariable Long id) {
        return new ResponseEntity<>(authService.makeUserAdmin(id), HttpStatus.OK);
        // TODO: status fail 404 not found; 502 bad gateway
        // Если ошибка + подстрока Not Found - 404
        // Если ошибка без подстроки - 502
    }

    @PostMapping("/users")
    public ResponseEntity<ResponseModel> createUser(@RequestBody UserModel userModel) {
        System.out.println("\n\n\n\n");
        System.out.println(userModel);
        System.out.println("\n\n\n\n");
        ResponseModel responseModel = authService.createUser(userModel);
        return new ResponseEntity<>(responseModel, (responseModel.getMessage().toLowerCase().contains("created"))
                ? HttpStatus.CREATED
                : responseModel.getMessage().contains("name")
                ? HttpStatus.CONFLICT
                : HttpStatus.BAD_GATEWAY
        );
    }

    @DeleteMapping(value = "/users/{id}")
    public ResponseEntity<ResponseModel> deleteUser(@PathVariable Long id) {
        // TODO: Check status
        return new ResponseEntity<>(authService.deleteUser(id), HttpStatus.NO_CONTENT);
    }

    @GetMapping("/users/signed-out")
    public ResponseEntity<ResponseModel> signedOut(/*HttpSession httpSession*/) {
        return new ResponseEntity<>(authService.onSignOut(), HttpStatus.OK);
    }

    @GetMapping("/users/onerror")
    public ResponseEntity<ResponseModel> onError() {
        return new ResponseEntity<>(authService.onError(), HttpStatus.UNAUTHORIZED);
    }

    @GetMapping("/users/check")
    // @ResponseBody
    /** @param authentication объект стандартного типа с данными учетной записи
     * пользователя теущего http-сеанса, если ранее произошла успешная аутентификация,
     * получается внедрением зависимости через аргумент метода */
    public ResponseEntity<ResponseModel> checkUser(Authentication authentication) {
        ResponseModel responseModel = authService.check(authentication);
        return new ResponseEntity<>(
                responseModel,
                (responseModel.getData() != null)
                        ? HttpStatus.OK
                        : HttpStatus.UNAUTHORIZED
        );
    }
}
