package org.miracle.backend;

import org.miracle.backend.enteties.Category;
import org.miracle.backend.enteties.Product;
import org.miracle.backend.enteties.Role;
import org.miracle.backend.enteties.User;
import org.miracle.backend.repositories.ICategoryDao;
import org.miracle.backend.repositories.IProductDao;
import org.miracle.backend.repositories.IRoleDao;
import org.miracle.backend.repositories.IUserDao;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.math.BigDecimal;
import java.sql.Date;
import java.sql.Timestamp;

@SpringBootApplication
public class BackendApplication {

	@Value("${test.image.1}")
	private String img1;

	public static void main(String[] args) {
		SpringApplication.run(BackendApplication.class, args);
	}

	@Bean
	public CommandLineRunner initData(
			IProductDao productDao,
			IRoleDao roleDao,
			IUserDao userDao,
			ICategoryDao categoryDao,
			PasswordEncoder passwordEncoder) {
		return args -> {
			roleDao.save(Role.builder().name("ROLE_ADMIN").build());
			roleDao.save(Role.builder().name("ROLE_USER").build());
			Role adminRole = roleDao.findRoleByName("ROLE_ADMIN");
			Role userRole = roleDao.findRoleByName("ROLE_USER");

			userDao.save(
						User.builder()
							.name("Miracle")
							.password(passwordEncoder.encode("root"))
							.role(adminRole)
							.build()
			);
			userDao.save(
					User.builder()
							.name("Aleksandr")
							.password(passwordEncoder.encode("user"))
							.role(userRole)
							.build()
			);
			Category category1 = Category.builder()
					.name("детские")
//					.image(img1)
					.build();
			Category category2 = Category.builder()
					.name("праздничные")
					//.image(cake2CategoryImageString)
					.build();
			Category category3 = Category.builder()
					.name("свадебные")
					//.image(cake3CategoryImageString)
					.build();


			categoryDao.save(category1);
			categoryDao.save(category2);
			categoryDao.save(category3);


			Product Product1 =
					Product.builder()
							.name("Торт бочка с черной икрой")
							.description("Торт выполнен в виде бочки является полностью съедобным. При покраске используются пищевые красители. Такой подарок задаст праздничное настроение и кучу положительных эмоций!")
							.price(new BigDecimal("223.92"))
							.quantity(1)
							.category(category1)
							.image(img1)
							.creationTimestamp(new Timestamp(System.currentTimeMillis()))
							.build();
			productDao.save(Product1);
			Product Product2 =
					Product.builder()
							.name("Торт \"Наполеон\"")
							.description("Слоеный торт с тонкими коржами, пропитанными кремом на основе сгущенного молока или заварного крема. Верх украшается крошками из тех же коржей.")
							.price(new BigDecimal("22.92"))
							.quantity(1)
							.category(category2)
							.image(img1)
							.creationTimestamp(new Timestamp(System.currentTimeMillis()))
							.build();
			productDao.save(Product2);
			Product Product3 =
					Product.builder()
							.name("Торт \"Медовик\"")
							.description("Пышные медовые коржи, пропитанные сметанным или заварным кремом. Торт имеет мягкую текстуру и нежный вкус меда.")
							.price(new BigDecimal("56.92"))
							.quantity(1)
							.category(category2)
							.image(img1)
							.creationTimestamp(new Timestamp(System.currentTimeMillis()))
							.build();
			productDao.save(Product3);
			Product Product4 =
					Product.builder()
							.name("Торт \"Прага\"")
							.description("Шоколадный бисквит с прослойками из шоколадного крема и глазурью. Иногда украшается шоколадной стружкой или какао.")
							.price(new BigDecimal("77.92"))
							.quantity(1)
							.category(category3)
							.image(img1)
							.creationTimestamp(new Timestamp(System.currentTimeMillis()))
							.build();
			productDao.save(Product4);
			Product Product5 =
					Product.builder()
							.name("Торт \"Тирамису\"")
							.description("Итальянский десерт из слоев бисквитного печенья савоярди, пропитанного кофе, с кремом из маскарпоне, яиц и сахара. Верх посыпается какао.")
							.price(new BigDecimal("112.2"))
							.quantity(1)
							.category(category3)
							.image(img1)
							.creationTimestamp(new Timestamp(System.currentTimeMillis()))
							.build();
			productDao.save(Product5);
			Product Product6 =
					Product.builder()
							.name("Торт \"Чизкейк\"")
							.description("Основой служит песочное печенье или крекеры, смешанные с маслом, на которые выкладывается слой крема из сливочного сыра, сахара и яиц. Может быть запеченным или нет.")
							.price(new BigDecimal("140.00"))
							.quantity(1)
							.category(category3)
							.image(img1)
							.creationTimestamp(new Timestamp(System.currentTimeMillis()))
							.build();
			productDao.save(Product6);
			Product Product7 =
					Product.builder()
							.name("Торт \"Шоколадный\"")
							.description("Богатый шоколадный бисквит с шоколадным кремом или ганашем. Часто украшается шоколадной стружкой, орехами или ягодами.")
							.price(new BigDecimal("99.99"))
							.quantity(1)
							.category(category3)
							.image(img1)
							.creationTimestamp(new Timestamp(System.currentTimeMillis()))
							.build();
			productDao.save(Product7);
			Product Product8 =
					Product.builder()
							.name("Торт \"Красный бархат\"")
							.description("Нежный бисквит ярко-красного цвета с легким шоколадным вкусом, пропитанный сливочно-сырным кремом.")
							.price(new BigDecimal("76.06"))
							.quantity(1)
							.category(category1)
							.image(img1)
							.creationTimestamp(new Timestamp(System.currentTimeMillis()))
							.build();
			productDao.save(Product8);
			Product Product9 =
					Product.builder()
							.name("Торт \"Птичье молоко\"")
							.description("Воздушный торт с суфле из белков, желатина и сгущенного молока, покрытый шоколадной глазурью.")
							.price(new BigDecimal("44.44"))
							.quantity(1)
							.category(category1)
							.image(img1)
							.creationTimestamp(new Timestamp(System.currentTimeMillis()))
							.build();
			productDao.save(Product9);
			Product Product10 =
					Product.builder()
							.name("Фруктовый торт")
							.description("Легкий бисквитный торт с прослойками из свежих фруктов и крема (заварной, сливочный или йогуртовый). Верх украшается фруктами и ягодами.")
							.price(new BigDecimal("133.11"))
							.quantity(1)
							.category(category2)
							.image(img1)
							.creationTimestamp(new Timestamp(System.currentTimeMillis()))
							.build();
			productDao.save(Product10);
			Product Product11 =
					Product.builder()
							.name("Торт \"Сметанник\"")
							.description("Пышные коржи, пропитанные сладким сметанным кремом. Иногда добавляют орехи или ягоды для вкуса.")
							.price(new BigDecimal("166.77"))
							.quantity(1)
							.category(category2)
							.image(img1)
							.creationTimestamp(new Timestamp(System.currentTimeMillis()))
							.build();
			productDao.save(Product11);
			Product Product12 =
					Product.builder()
							.name("Торт \"Киевский\"")
							.description("Легкие и хрустящие коржи на основе орехов (чаще всего фундука) и безе, с масляным кремом. Верх обычно украшается орехами и кремом.")
							.price(new BigDecimal("10.00"))
							.quantity(1)
							.category(category1)
							.image(img1)
							.creationTimestamp(new Timestamp(System.currentTimeMillis()))
							.build();
			productDao.save(Product12);
		};
	}
}
