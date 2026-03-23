package ma.enset.inventoryservice;

import ma.enset.inventoryservice.entities.Product;
import ma.enset.inventoryservice.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import java.util.UUID;

@SpringBootApplication
public class InventoryServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(InventoryServiceApplication.class, args);
    }
    @Bean
    CommandLineRunner cm(ProductRepository productRepository) {
        return args -> {
            productRepository.save(Product.builder()
                            .id("P01")
                            .name("Computer")
                            .price(11000)
                            .quantity(12)
                            .build());
            productRepository.save(Product.builder()
                    .id("P02")
                    .name("Phone")
                    .price(9000)
                    .quantity(22)
                    .build());
            productRepository.save(Product.builder()
                    .id("P03")
                    .name("Camera")
                    .price(4000)
                    .quantity(32)
                    .build());
        };
}
}
