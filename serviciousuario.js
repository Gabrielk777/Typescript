"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ServicioUsuario = void 0;
const usuario_js_1 = require("./usuario.js");
class ServicioUsuario {
    usuarios = [];
    agregar(usuario) {
        this.usuarios.push(usuario);
    }
    listar() {
        return this.usuarios;
    }
}
exports.ServicioUsuario = ServicioUsuario;
//# sourceMappingURL=serviciousuario.js.map