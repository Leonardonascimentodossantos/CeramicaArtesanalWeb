package br.com.senac.ceramicaartesanalweb.repository;

import br.com.senac.ceramicaartesanalweb.model.Cliente;
import java.util.List;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

@Repository
public class ClienteRepository {

    private final JdbcTemplate jdbcTemplate;

    public ClienteRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public List<Cliente> listar() {
        String sql = "SELECT id, nome, email FROM cliente";

        return jdbcTemplate.query(sql, (rs, rowNum)
                -> new Cliente(
                        rs.getInt("id"),
                        rs.getString("nome"),
                        rs.getString("email")
                )
        );
    }

    public Cliente salvar(Cliente cliente) {
        String sql = "INSERT INTO cliente (nome, email) VALUES (?, ?)";

        jdbcTemplate.update(sql, cliente.getNome(), cliente.getEmail());

        return jdbcTemplate.queryForObject(
                "SELECT id, nome, email FROM cliente WHERE id = LAST_INSERT_ID()",
                (rs, rowNum) -> new Cliente(
                        rs.getInt("id"),
                        rs.getString("nome"),
                        rs.getString("email")
                )
        );
    }
}
