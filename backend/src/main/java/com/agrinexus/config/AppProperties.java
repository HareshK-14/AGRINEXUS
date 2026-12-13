package com.agrinexus.config;

import lombok.Getter;
import lombok.Setter;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.validation.annotation.Validated;

@Getter
@Setter
@Validated
@ConfigurationProperties(prefix = "app")
public class AppProperties {

    private Jwt jwt = new Jwt();
    private File file = new File();
    private Ml ml = new Ml();

    @Getter
    @Setter
    public static class Jwt {
        private String secret = "defaultSecretKeyForDevelopmentOnlyMustBeChangedInProduction";
        private long accessTokenExpiration = 3600000L;
        private long refreshTokenExpiration = 86400000L;
    }

    @Getter
    @Setter
    public static class File {
        private String uploadDir = "./uploads";
    }

    @Getter
    @Setter
    public static class Ml {
        private Service service = new Service();

        @Getter
        @Setter
        public static class Service {
            private String url = "http://localhost:8000";
        }
    }
}
