package br.com.senac.ceramicaartesanalweb.controller;

import br.com.senac.ceramicaartesanalweb.model.Produto;
import br.com.senac.ceramicaartesanalweb.repository.ProdutoRepository;
import java.util.List;
import java.util.Map;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/produtos")
@CrossOrigin(origins = "*")
public class ProdutoController {

    private final ProdutoRepository repository;

    public ProdutoController(ProdutoRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Produto> listar() {
        return repository.listar();
    }

    @PostMapping
    public String cadastrar(@RequestBody Produto produto) {
        repository.salvar(produto);
        return "Produto cadastrado com sucesso!";
    }

    @GetMapping("/categorias")
    public List<Map<String, Object>> listarCategorias() {
        return repository.listarCategorias();
    }

    @GetMapping("/artistas")
    public List<Map<String, Object>> listarArtistas() {
        return repository.listarArtistas();
    }
}
