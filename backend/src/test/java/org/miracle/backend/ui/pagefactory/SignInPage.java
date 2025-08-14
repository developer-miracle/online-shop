package org.miracle.backend.ui.pagefactory;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;

import java.util.List;

public class SignInPage extends AbstractPage {

    private By loginField = By.id("text-field-username");
    private By passwordField = By.id("text-field-password");
    private By signInButton = By.cssSelector("#signInButton");
    private By errorBlock = By.cssSelector("#errorBlock");
    private By errorLoginPassword = By.cssSelector("#error-login-password");
    private By signUpButton = By.cssSelector("#sign-up-button");

    public SignInPage(WebDriver driver) {
        super(driver);
        System.out.println("SignInPage Loaded");
    }

    public SignUpPage clickSignUp() {
        driver.findElement(signUpButton).click();
        return new SignUpPage(driver);
    }

    // симуляция ввода пользователем имени в форму входа
    public SignInPage typeUserName(String userName) {
        driver.findElement(loginField).sendKeys(userName);
        return this;
    }

    // симуляция ввода пользователем пароля в форму входа
    public SignInPage typePassword(String password) {
        driver.findElement(passwordField).sendKeys(password);
        return this;
    }

    // ввод имени и пароля,
    // и затем - симуляция клика пользователя по кнопке отправки формы входа
    // (для неверных учетных данных)
    public SignInPage loginWithInvalidCredentials(String userName, String password) {
        this.typeUserName(userName);
        this.typePassword(password);
        driver.findElement(signInButton).click();
        return new SignInPage(driver);
    }

    // ввод имени и пароля,
    // и затем - симуляция клика пользователя по кнопке отправки формы входа
    // (для верных учетных данных)
    public AccountPage loginWithValidCredentials(String userName, String password) {
        this.typeUserName(userName);
        this.typePassword(password);
        driver.findElement(signInButton).click();
//        return new HomePage(driver);
        return new AccountPage(driver);
    }

    // попытка предоставления текста из модального окна
    // отображения ошибок
    public String getErrorText() {
        List<WebElement> errorBlockElements = driver.findElements(errorBlock);
        System.out.println(errorBlockElements);
        return !errorBlockElements.isEmpty() ? errorBlockElements.get(0).getText() : null;
    }

    // попытка предоставления текста из элемента, отображающего ошибку ввода логина/пароля
    public String getErrorLoginPasswordText() {
        List<WebElement> errorBlockElements = driver.findElements(errorLoginPassword);
        System.out.println(errorBlockElements);
        return !errorBlockElements.isEmpty() ? errorBlockElements.get(0).getText() : null;
    }
}
