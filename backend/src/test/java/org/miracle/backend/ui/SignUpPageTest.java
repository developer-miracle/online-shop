package org.miracle.backend.ui;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.miracle.backend.BackendApplication;
import org.miracle.backend.ui.pagefactory.AccountPage;
import org.miracle.backend.ui.pagefactory.SignInPage;
import org.miracle.backend.ui.pagefactory.SignUpPage;

import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.junit.jupiter.SpringExtension;
import static org.junit.jupiter.api.Assertions.*;

@ExtendWith(SpringExtension.class)
@SpringBootTest(
        webEnvironment = SpringBootTest.WebEnvironment.DEFINED_PORT,
        classes = BackendApplication.class
)
public class SignUpPageTest extends AbstractPageTest {

    private SignUpPage signUpPage;

    @BeforeEach
    public void setupCase() throws InterruptedException {
        // перед каждым кейсом теста раздела входа
        // через модель каркаса страницы симулируем открытие раздела входа
        // как седствие клика по пункту навигационного меню

//        signUpPage = indexPage.clickSignUp();
        SignInPage signInPage = indexPage.clickSignIn();
        signUpPage = signInPage.clickSignUp();
        Thread.sleep(1000);
    }

    @Test
    @Order(1)
    public void givenCorrectUserNameAndPasswordWhenSubmitButtonClickThenRegisterAndLogin() throws InterruptedException {
        AccountPage accountPage = signUpPage.signUpWithValidCredentials("four", "UserPassword4");
        Thread.sleep(3000);
        assertEquals("http://192.168.31.2:3000/account", driver.getCurrentUrl());
        String logOutButtonText = accountPage.getLogOutButtonText();
        assertNotNull(logOutButtonText);
        assertEquals("выход", logOutButtonText);
    }

    @Test
    @Order(2)
    public void givenUsedUserNameAndPasswordWhenSubmitButtonClickThenUniqueNameConstraintViolationShown() {
        signUpPage.signUpWithUniqueNameConstraintViolation("Aleksandr", "user");
//        String logOutButtonText = indexPage.getLogOutButtonText();
//        // пункт меню для выхода из учетной записи не должен был появиться
//        assertNull(logOutButtonText);
        String errorText = signUpPage.getErrorText();
        assertNotNull(errorText);
        assertEquals("Пользователь с таким логином уже существует", errorText);
    }
}
