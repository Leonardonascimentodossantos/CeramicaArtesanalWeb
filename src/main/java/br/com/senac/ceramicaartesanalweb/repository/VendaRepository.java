package br.com.senac.ceramicaartesanalweb.repository;

import br.com.senac.ceramicaartesanalweb.model.VendaRequest;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.Map;

@Repository
public class VendaRepository {

    private final JdbcTemplate jdbcTemplate;

    public VendaRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @Transactional
    public Integer salvar(VendaRequest venda) {

        Integer estoque = jdbcTemplate.queryForObject(
                "SELECT quantidade FROM produto WHERE id = ?",
                Integer.class,
                venda.getProdutoId()
        );

        if (estoque == null) {
            throw new IllegalArgumentException("Produto não encontrado.");
        }

        if (venda.getQuantidade() > estoque) {
            throw new IllegalArgumentException(
                    "Estoque insuficiente. Disponível: " + estoque
            );
        }

        jdbcTemplate.update(
                "INSERT INTO venda (pagamento, cliente_id) VALUES (?, ?)",
                venda.getPagamento(),
                venda.getClienteId()
        );

        Integer vendaId = jdbcTemplate.queryForObject(
                "SELECT LAST_INSERT_ID()",
                Integer.class
        );

        jdbcTemplate.update(
                "INSERT INTO item_venda (quantidade, produto_id, venda_id) VALUES (?, ?, ?)",
                venda.getQuantidade(),
                venda.getProdutoId(),
                vendaId
        );

        jdbcTemplate.update(
                "UPDATE produto SET quantidade = quantidade - ? WHERE id = ?",
                venda.getQuantidade(),
                venda.getProdutoId()
        );

        return vendaId;
    }

    public List<Map<String, Object>> listar() {

        String sql = """
        SELECT
            v.id,
            c.nome AS cliente,
            v.data,
            v.pagamento,
            COALESCE(SUM(iv.quantidade * p.preco), 0) AS total
        FROM venda v
        INNER JOIN cliente c ON c.id = v.cliente_id
        LEFT JOIN item_venda iv ON iv.venda_id = v.id
        LEFT JOIN produto p ON p.id = iv.produto_id
        GROUP BY v.id, c.nome, v.data, v.pagamento
        ORDER BY v.data DESC
        """;

        return jdbcTemplate.queryForList(sql);
    }
}
