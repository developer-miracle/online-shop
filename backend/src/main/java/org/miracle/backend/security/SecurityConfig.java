package org.miracle.backend.security;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.annotation.Order;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.authentication.builders.AuthenticationManagerBuilder;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configuration.WebSecurityCustomizer;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.util.matcher.AntPathRequestMatcher;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.EnableWebMvc;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import java.util.Arrays;
import java.util.List;

// Образует бин из класса
@Configuration
// Бин защиты по веб адресам
@EnableWebSecurity
// Ставит на прервое место в очереди пайплайна
@Order(1)
// Включаем сохранение сессии в бд
//@EnableJdbcHttpSession

@EnableMethodSecurity(
        prePostEnabled = true,
        securedEnabled = true,
        jsr250Enabled = true
)
@EnableWebMvc
public class SecurityConfig{
    private final HibernateWebAuthProvider authProvider;
    private final RestAuthenticationEntryPoint restAuthenticationEntryPoint;
    private final SavedRequestAwareSuccessHandler savedRequestAwareSuccessHandler;

    @Value("${frontend.address}")
    private String frontend_address;
    @Value("${frontend.port}")
    private String frontend_port;

    public SecurityConfig(
            HibernateWebAuthProvider authProvider,
            RestAuthenticationEntryPoint restAuthenticationEntryPoint,
            SavedRequestAwareSuccessHandler savedRequestAwareSuccessHandler
    ) {
        this.authProvider = authProvider;
        this.restAuthenticationEntryPoint = restAuthenticationEntryPoint;
        this.savedRequestAwareSuccessHandler = savedRequestAwareSuccessHandler;
    }

//    @Bean
//    public UserDetailsService getUserDetailsService() {
//        return new UserDetailsServiceImpl();
//    }

//    @Bean
//    public BCryptPasswordEncoder passwordEncoder() {
//        return new BCryptPasswordEncoder();
//    }

//    public DaoAuthenticationProvider authenticationProvider() {
//        DaoAuthenticationProvider daoAuthenticationProvider = new DaoAuthenticationProvider();
//
//        daoAuthenticationProvider.setUserDetailsService(getUserDetailsService());
//        daoAuthenticationProvider.setPasswordEncoder(passwordEncoder());
//
//        return daoAuthenticationProvider;
//    }

    @Bean
    public AuthenticationManager authManager(HttpSecurity http) throws Exception {
        AuthenticationManagerBuilder authenticationManagerBuilder =
                http.getSharedObject(AuthenticationManagerBuilder.class);
        authenticationManagerBuilder.authenticationProvider(authProvider);
        return authenticationManagerBuilder.build();
    }

    @Bean
    public WebSecurityCustomizer webSecurityCustomizer() {
        return (web) -> web.ignoring()
                .requestMatchers("/css/**", "/js/**", "/img/**", "/lib/**", "/favicon.ico");
    }

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
                // Отключение проверки токена csrf в связи с тем,
                // что веб-запросы отправлются не из веб-страниц формами,
                // а кодом ajax на языке javascript
                .csrf(csrf -> csrf.disable())
                // Отключение модуля проверки кросс-доменных запросов
//                 .cors(cors -> cors.disable())
//                .cors(Customizer.withDefaults())
                .cors(cors -> cors.configurationSource(corsConfigurationSource()))
            .exceptionHandling(exceptionHandling -> exceptionHandling
                    .authenticationEntryPoint(restAuthenticationEntryPoint)
            )
                // Раздел отображений: адрес запроса -> настройки доступа
            .authorizeHttpRequests(auth -> auth
//                    .anyRequest().permitAll()

                    // разрешить всем
                    .requestMatchers(HttpMethod.GET,"/api/categories").permitAll()
                    .requestMatchers(HttpMethod.GET,"/api/products").permitAll()
                    .requestMatchers(HttpMethod.GET,"/api/products/**").permitAll()
                    .requestMatchers(HttpMethod.GET,"/api/products/count").permitAll()
                    .requestMatchers(HttpMethod.GET, "/api/auth/users/onerror").permitAll()
                    .requestMatchers(HttpMethod.POST, "/error").permitAll()
                    .requestMatchers(HttpMethod.GET, "/error").permitAll()
                    .requestMatchers(HttpMethod.GET,"/api/auth/users/signed-out").permitAll()
                    .requestMatchers(HttpMethod.GET,"/api/auth/users/check").permitAll()
                    .requestMatchers(HttpMethod.POST, "/api/auth/users").permitAll()

                    // разрешить только аутентифицированным пользователям с любой ролью
                    .requestMatchers(HttpMethod.GET,"/api/auth/logout").authenticated()
                    .requestMatchers(HttpMethod.DELETE, "/api/auth/users/**").authenticated()

                    // только для пользователей с ролью ROLE_ADMIN
                    .requestMatchers("/admin/**").hasRole("ADMIN")
                    .requestMatchers("/api/*/admin/**").hasRole("ADMIN")
                    .requestMatchers("/api/products").hasRole("ADMIN")




//                    .requestMatchers(HttpMethod.GET,"/api/products/").permitAll()
//                    .requestMatchers(HttpMethod.GET,"/api/products*").permitAll()
//                    .requestMatchers(HttpMethod.GET,"/api/products/*").permitAll()
//                    .requestMatchers(HttpMethod.GET,"/api/products**").permitAll()
//                    .requestMatchers(HttpMethod.GET,"/api/products/**").permitAll()

//                    .requestMatchers(HttpMethod.POST,"/shop/login**").permitAll()
//                    .requestMatchers(HttpMethod.GET, "/api/auth/role**").permitAll()
//                    .requestMatchers("/api/auth/roles").permitAll()

                    // разрешить только аутентифицированным пользователям с любой ролью
//                    .requestMatchers("/api/cart**").authenticated()




                    // настройки доступов по шаблонам адресов к группам веб-страниц:
                    // разделяемой (общие веб-страницы) и административной (веб-страницы только для администраторов)
//                    .requestMatchers("/shared**").permitAll()



                    /*.anyRequest().authenticated()*/
                    //.requestMatchers("/Admin/**").hasRole("ADMIN")
                    //.requestMatchers("/user/**").hasRole("USER")
                    //.requestMatchers("/**").permitAll().and().formLogin().and().csrf().disable();
            )
            // раздел настройки ответов после попытки авторизации
            .formLogin(form -> form
                    .successHandler(savedRequestAwareSuccessHandler)
                    // Путь на который фронт отправляет логин и пароль для аутентификации
                    .loginProcessingUrl("/api/auth/login")
                    .failureUrl("/api/auth/users/onerror")
                    // установка пользовательского URI, на который должен обратиться клиент
                    // для попытки входа в учетную запись -
                    // не производится, потому что в Spring Security
                    // предустановлен URI /login,
                    // на который необходимо отправлять POST-запрос с телом
                    // в формате x-www-form-urlencoded,
                    // содержащим два строковых параметра:
                    // username и password
            )
            // раздел настройки выхода из учетной записи
            .logout(logout -> logout
                    // Очищает оперативную память сразу после выхода пользователя(уничтожает объект)
                    .clearAuthentication(true)
                    // установка пользовательского URI, на который должен обратиться клиент
                    // для выхода из учетной записи
                    .logoutRequestMatcher(new AntPathRequestMatcher("/api/auth/logout"))
                    // адрес перенаправления на бэкенде в случае успешного выхода из учетной записи
                    .logoutSuccessUrl("/api/auth/users/signed-out")

            );
//         .headers(httpSecurityHeadersConfigurer ->
//                        httpSecurityHeadersConfigurer
//                                .httpStrictTransportSecurity(hstsConfig ->
//                                        hstsConfig
//                                                .maxAgeInSeconds(0)
//                                                .includeSubDomains(true)
//                                )
//            );
        return http.build();
    }

    @Bean
    CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();

        configuration.setAllowedOrigins(Arrays.asList("http://" + frontend_address + ":" + frontend_port));
        configuration.setAllowedMethods(Arrays.asList("GET","POST","PATCH", "PUT", "DELETE", "OPTIONS", "HEAD"));
        configuration.setAllowCredentials(true);
        configuration.setAllowedHeaders(Arrays.asList("*"));
        configuration.setExposedHeaders(Arrays.asList("X-Get-Header"));
        configuration.setMaxAge(3600L);
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);
        return source;
    }
}
