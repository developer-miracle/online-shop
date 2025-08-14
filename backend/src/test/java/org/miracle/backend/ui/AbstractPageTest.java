package org.miracle.backend.ui;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.BeforeEach;
import org.miracle.backend.ui.pagefactory.IndexPage;
import org.miracle.backend.ui.pagefactory.SignUpPage;
import org.openqa.selenium.WebDriver;
// Уточнение, какой тип драйвера будет использоваться в тестировании
import org.openqa.selenium.chrome.ChromeDriver;
//import org.openqa.selenium.firefox.FirefoxDriver;

import java.time.Duration;
import java.util.concurrent.TimeUnit;

public abstract class AbstractPageTest {

    protected static WebDriver driver;
    protected IndexPage indexPage;
    @BeforeAll
    public static void setupAll() {
        // обращение к JVM: установить значение свойства webdriver.gecko.driver
        // в driver/geckodriver
        System.setProperty(
                "webdriver.chrome.driver",
                "driver/chromedriver.exe"
        );
        System.setProperty("webdriver.chrome.whitelistedIps", "192.168.31.2");
    }

    @BeforeEach
    public void setupEach() {
        // запускаем браузер
        driver = new ChromeDriver();
        // устанавливаем глобальную настройку ожидания:
        // всегда после выполнения действий с представлением ожидать 5 секунд,
        // и если последствия действий еще не проявились на странице - ждать дополнительно
        long time = 5000;
        driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(time));
        // развернуть окно браузера на весь экран
        driver.manage().window().maximize();
        // выполнить http-get запрос в браузере по указанному адресу
        driver.get("http://192.168.31.2:3000/");
        indexPage = new IndexPage(driver);
    }

    @AfterEach
    public void disposeEach() {
        // после окончания каждого тест-кейса закрывать браузер
        driver.quit();
    }
}
