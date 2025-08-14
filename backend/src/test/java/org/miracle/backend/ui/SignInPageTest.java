package org.miracle.backend.ui;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.miracle.backend.BackendApplication;
import org.miracle.backend.ui.pagefactory.SignInPage;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.junit.jupiter.SpringExtension;

import static org.junit.jupiter.api.Assertions.*;

@ExtendWith(SpringExtension.class)
@SpringBootTest(
        webEnvironment = SpringBootTest.WebEnvironment.DEFINED_PORT,
        classes = BackendApplication.class
)
public class SignInPageTest extends AbstractPageTest {

    private SignInPage signInPage;

    @BeforeEach
    public void setupCase() throws InterruptedException {
        // перед каждым кейсом теста раздела входа
        // через модель каркаса страницы симулируем открытие раздела входа
        // как следствие клика по пункту навигационного меню
        signInPage = indexPage.clickSignIn();
        Thread.sleep(1000);
    }

    @Test
    @Order(1)
    public void performSignInWithCorrectAdminUserNameAndPassword() throws InterruptedException {
        signInPage.loginWithValidCredentials("miracle", "root");
        Thread.sleep(3000);
        assertEquals("http://192.168.31.2:3000/account", driver.getCurrentUrl());
        String logOutButtonText = indexPage.getLogOutButtonText();
        assertNotNull(logOutButtonText);
        // TODO: Изменить проверку на админа, сейчас сравнение по слову "выход", что не доказывает того факта, что защел пользователь с ролью ADMIN
        assertEquals("выход", logOutButtonText);
    }

    @Test
    @Order(2)
    public void failSignInWithWrongUserNameAndCorrectAdminPassword() throws InterruptedException {
        //signInPage =
        signInPage.loginWithInvalidCredentials("wrong", "AdminPassword1");
        Thread.sleep(3000);
        assertEquals("http://192.168.31.2:3000/signin", driver.getCurrentUrl());
//        String logOutButtonText = indexPage.getLogOutButtonText();
//         assertEquals("", logOutButtonText);
//        assertNull(logOutButtonText);
        String errorText = signInPage.getErrorLoginPasswordText();
        assertNotNull(errorText);
        assertEquals("Неверный логин или пароль", errorText);
    }
}
