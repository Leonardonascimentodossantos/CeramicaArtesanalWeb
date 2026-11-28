package br.com.senac.ceramicaartesanalweb.controller;

import br.com.senac.ceramicaartesanalweb.model.VendaRequest;
import br.com.senac.ceramicaartesanalweb.repository.VendaRepository;
import java.util.List;
import java.util.Map;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/vendas")
@CrossOrigin(origins = "*")
public class VendaController {

    private final VendaRepository repository;

    public VendaController(VendaRepository repository) {
        this.repository = repository;
    }

    @PostMapping
    public Map<String, Object> cadastrar(@RequestBody VendaRequest venda) {
        Integer id = repository.salvar(venda);

        return Map.of(
                "mensagem", "Venda cadastrada com sucesso!",
                "id", id
        );
    }

    @GetMapping
    public List<Map<String, Object>> listar() {
        return repository.listar();
    }
}
