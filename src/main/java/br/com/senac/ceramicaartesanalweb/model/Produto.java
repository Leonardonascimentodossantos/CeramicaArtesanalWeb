package br.com.senac.ceramicaartesanalweb.model;

public class Produto {

    private Integer id;
    private String nome;
    private Double preco;
    private Integer quantidade;
    private String cor;
    private Double peso;
    private String descricao;
    private Integer categoriaId;
    private Integer artistaId;

    public Produto() {
    }

    public Produto(Integer id, String nome, Double preco,
            Integer quantidade, String cor, Double peso,
            String descricao, Integer categoriaId, Integer artistaId) {
        this.id = id;
        this.nome = nome;
        this.preco = preco;
        this.quantidade = quantidade;
        this.cor = cor;
        this.peso = peso;
        this.descricao = descricao;
        this.categoriaId = categoriaId;
        this.artistaId = artistaId;
    }

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }

    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }

    public Double getPreco() { return preco; }
    public void setPreco(Double preco) { this.preco = preco; }

    public Integer getQuantidade() { return quantidade; }
    public void setQuantidade(Integer quantidade) { this.quantidade = quantidade; }

    public String getCor() { return cor; }
    public void setCor(String cor) { this.cor = cor; }

    public Double getPeso() { return peso; }
    public void setPeso(Double peso) { this.peso = peso; }

    public String getDescricao() { return descricao; }
    public void setDescricao(String descricao) { this.descricao = descricao; }

    public Integer getCategoriaId() { return categoriaId; }
    public void setCategoriaId(Integer categoriaId) { this.categoriaId = categoriaId; }

    public Integer getArtistaId() { return artistaId; }
    public void setArtistaId(Integer artistaId) { this.artistaId = artistaId; }
}