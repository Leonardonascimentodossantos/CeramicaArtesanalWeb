package br.com.senac.ceramicaartesanalweb.repository;

import br.com.senac.ceramicaartesanalweb.model.Produto;
import java.util.List;
import java.util.Map;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

@Repository
public class ProdutoRepository {

    private final JdbcTemplate jdbcTemplate;

    public ProdutoRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public List<Produto> listar() {
        String sql = """
            SELECT id, nome, preco, quantidade, cor, peso,
                   descricao, categoria_id, artista_id
            FROM produto
            """;

        return jdbcTemplate.query(sql, (rs, rowNum)
                -> new Produto(
                        rs.getInt("id"),
                        rs.getString("nome"),
                        rs.getDouble("preco"),
                        rs.getInt("quantidade"),
                        rs.getString("cor"),
                        rs.getDouble("peso"),
                        rs.getString("descricao"),
                        rs.getInt("categoria_id"),
                        rs.getInt("artista_id")
                )
        );
    }

    public void salvar(Produto produto) {
        String sql = """
            INSERT INTO produto
            (nome, preco, quantidade, cor, peso, descricao,
             categoria_id, artista_id)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            """;

        jdbcTemplate.update(
                sql,
                produto.getNome(),
                produto.getPreco(),
                produto.getQuantidade(),
                produto.getCor(),
                produto.getPeso(),
                produto.getDescricao(),
                produto.getCategoriaId(),
                produto.getArtistaId()
        );
    }

    public List<Map<String, Object>> listarCategorias() {
        return jdbcTemplate.queryForList(
                "SELECT id, tipo FROM categoria ORDER BY tipo"
        );
    }

    public List<Map<String, Object>> listarArtistas() {
        return jdbcTemplate.queryForList(
                "SELECT id, nome FROM artista ORDER BY nome"
        );
    }
}
