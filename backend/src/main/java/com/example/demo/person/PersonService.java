package com.example.demo.person;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class PersonService {
    private final PersonRepository repo;

    public PersonService(PersonRepository repo) { this.repo = repo; }

    public List<Person> findAll() { return repo.findAll(); }

    public Person findById(Long id) {
        return repo.findById(id).orElseThrow(() -> new NotFoundException("Person id=" + id + " not found"));
    }

    public Person create(Person p) {
        p.setId(null);
        return repo.save(p);
    }

    public Person update(Long id, Person incoming) {
        Person existing = findById(id);
        existing.setFirstName(incoming.getFirstName());
        existing.setLastName(incoming.getLastName());
        existing.setEmail(incoming.getEmail());
        existing.setPhone(incoming.getPhone());
        existing.setBirthDate(incoming.getBirthDate());
        return repo.save(existing);
    }

    public void delete(Long id) {
        if (!repo.existsById(id)) throw new NotFoundException("Person id=" + id + " not found");
        repo.deleteById(id);
    }
}
