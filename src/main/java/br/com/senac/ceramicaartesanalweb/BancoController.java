package br.com.senac.ceramicaartesanalweb;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class BancoController {

    private final JdbcTemplate jdbcTemplate;

    public BancoController(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @GetMapping("/api/banco")
    public String testarBanco() {
        Integer resultado = jdbcTemplate.queryForObject(
                "SELECT 1", Integer.class);
        return "MySQL conectado com sucesso! Resultado: " + resultado;
    }
}