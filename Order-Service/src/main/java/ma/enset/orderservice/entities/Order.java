package ma.enset.orderservice.entities;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.util.List;

@Entity
@Getter @Setter @AllArgsConstructor @NoArgsConstructor @Builder @ToString
@Table(name = "orders")
public class Order {
    @Id
    private String orderId;
    private LocalDate date;
    @Enumerated(EnumType.STRING)
    private OrderState orderState;
    @OneToMany(mappedBy = "order")
    private List<ProductItem> productItems;
}
