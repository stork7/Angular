package com.example.demo.person;

import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.util.UriComponentsBuilder;
import org.springframework.web.bind.annotation.CrossOrigin;
import java.net.URI;
import java.util.List;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/api/persons")
public class PersonController {
    private final PersonService service;

    public PersonController(PersonService service) { this.service = service; }

    @GetMapping
    public List<Person> all() {
        return service.findAll(); // 200 OK
    }

    @GetMapping("/{id}")
    public Person one(@PathVariable Long id) {
        return service.findById(id); // 200 OK lub 404
    }

    @PostMapping
    public ResponseEntity<Person> create(@Valid @RequestBody Person p, UriComponentsBuilder ucb) {
        Person created = service.create(p);
        URI location = ucb.path("/com/example/demo/api/persons/{id}").buildAndExpand(created.getId()).toUri();
        return ResponseEntity.created(location).body(created); // 201 Created
    }

    @PutMapping("/{id}")
    public Person update(@PathVariable Long id, @Valid @RequestBody Person p) {
        return service.update(id, p); // 200 OK lub 404/400
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build(); // 204 No Content
    }
}
