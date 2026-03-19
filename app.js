"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const usuario_js_1 = require("./usuario.js");
const serviciousuario_js_1 = require("./serviciousuario.js");
const servicio = new serviciousuario_js_1.ServicioUsuario();
servicio.agregar(new usuario_js_1.Usuario(1, "kenyiro"));
servicio.agregar(new usuario_js_1.Usuario(2, "sebastian"));
console.log(servicio.listar());
