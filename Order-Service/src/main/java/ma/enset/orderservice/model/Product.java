package ma.enset.orderservice.model;

import lombok.*;

@Getter @Setter @AllArgsConstructor @NoArgsConstructor @Builder @ToString
public class Product {
    private String id;
    private String name;
    private double price;
    private int quantity;
}
