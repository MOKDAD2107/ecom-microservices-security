package ma.enset.orderservice.web;

import ma.enset.orderservice.entities.Order;
import ma.enset.orderservice.repository.OrderRepository;
import ma.enset.orderservice.restclients.InventoryRestClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api")
public class OrderRestController {
    private OrderRepository orderRepository;
    private InventoryRestClient inventoryRestClient;

    public OrderRestController(OrderRepository orderRepository, InventoryRestClient inventoryRestClient) {
        this.orderRepository = orderRepository;
        this.inventoryRestClient = inventoryRestClient;
    }
    @GetMapping("/orders")
    public List<Order> findallorders(){
        List<Order> allorders=orderRepository.findAll();
        allorders.forEach(o->
                o.getProductItems().forEach(pi->
                        pi.setProduct(inventoryRestClient.getProductById(pi.getProductId()))));
        return allorders;
    }

    @GetMapping("/orders/{id}")
    public Order findOrderById(@PathVariable String id){
        Order orderById=orderRepository.findById(id).get();
    orderById.getProductItems().forEach(pi->
            pi.setProduct(inventoryRestClient.getProductById(pi.getProductId())));
    return orderById;
    }
}
