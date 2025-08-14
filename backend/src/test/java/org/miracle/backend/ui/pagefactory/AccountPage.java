package org.miracle.backend.ui.pagefactory;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;

import java.util.List;

public class AccountPage  extends AbstractPage {
    private final By logOutButton = By.cssSelector("#button-log-out[href*='auth:out']");



    public AccountPage(WebDriver driver) {
        super(driver);
        System.out.println("AccountPage Loaded");
    }

    public String getLogOutButtonText() {
        List<WebElement> logOutButtonElement =
                driver.findElements(logOutButton);
        return !logOutButtonElement.isEmpty() ? logOutButtonElement.get(0).getText() : null;
    }
}
