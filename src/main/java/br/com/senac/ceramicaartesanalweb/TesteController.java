
package br.com.senac.ceramicaartesanalweb;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class TesteController {

    @GetMapping("/api/teste")
    public String testar() {
        return "API Cerâmica Artesanal funcionando!";
    }
}
