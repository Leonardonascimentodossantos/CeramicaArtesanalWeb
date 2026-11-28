package br.com.senac.ceramicaartesanalweb.controller;

import br.com.senac.ceramicaartesanalweb.model.Cliente;
import br.com.senac.ceramicaartesanalweb.repository.ClienteRepository;
import java.util.List;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/clientes")
@CrossOrigin(origins = "*")
public class ClienteController {

    private final ClienteRepository repository;

    public ClienteController(ClienteRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Cliente> listar() {
        return repository.listar();
    }

    @PostMapping
    public Cliente cadastrar(@RequestBody Cliente cliente) {
        return repository.salvar(cliente);
    }
}
