package org.miracle.backend.services.interfaces;

import org.miracle.backend.models.ResponseModel;
import org.miracle.backend.models.RoleModel;
import org.miracle.backend.models.UserModel;
import org.springframework.security.core.Authentication;


public interface IAuthService {
    ResponseModel getRoles();
    ResponseModel createRole(RoleModel roleModel);
    ResponseModel getRoleUsers(Long roleId);
//    ResponseModel getUsers();
    ResponseModel createUser(UserModel userModel);
    ResponseModel deleteUser(Long id);
    ResponseModel makeUserAdmin(Long id);

    ResponseModel check(Authentication authentication);
    ResponseModel onSignOut();
    ResponseModel onError();
}
