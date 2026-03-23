package ma.enset.orderservice;


import ma.enset.orderservice.entities.Order;
import ma.enset.orderservice.entities.OrderState;
import ma.enset.orderservice.entities.ProductItem;
import ma.enset.orderservice.model.Product;
import ma.enset.orderservice.repository.OrderRepository;
import ma.enset.orderservice.repository.ProductItemRepository;
import ma.enset.orderservice.restclients.InventoryRestClient;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;
import org.springframework.context.annotation.Bean;

import java.time.LocalDate;
import java.util.List;
import java.util.Random;
import java.util.UUID;

@SpringBootApplication
@EnableFeignClients
public class OrderServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(OrderServiceApplication.class, args);
    }
    @Bean
    CommandLineRunner commandLineRunner(OrderRepository orderRepository, InventoryRestClient inventoryRestClient, ProductItemRepository  productItemRepository) {
        return args -> {
            //List<Product> allProducts=inventoryRestClient.getAllProducts();
            List<String> productsIds = List.of("P01", "P02", "P03");
            for (int i = 0; i < 5; i++) {
                Order order = Order.builder()
                        .orderId(UUID.randomUUID().toString())
                        .date(LocalDate.now())
                        .orderState(OrderState.PENDING)
                        .build();
                Order saveorders = orderRepository.save(order);
                productsIds.forEach(pid -> {
                    ProductItem productItem = ProductItem.builder()
                            .productId(pid)
                            .quantity(new Random().nextInt(20))
                            .price(Math.random() * 8000 + 2000)
                            .order(saveorders)
                            .build();
                    productItemRepository.save(productItem);
                });
            }
        };
    }
}
