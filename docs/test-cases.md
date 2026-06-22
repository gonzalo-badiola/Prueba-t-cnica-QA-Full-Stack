#  Test Cases 

##  Módulo Funcional: Envío de dinero entre usuarios

---

##  Funcionalidad bajo prueba
Un usuario autenticado puede enviar dinero a otro usuario registrado mediante su número de celular, cumpliendo reglas de negocio definidas.

---

##  Reglas de negocio

- El monto mínimo por transacción es **$5.000 COP**
- El monto máximo por transacción es **$2.000.000 COP**
- El usuario no puede enviar más dinero del saldo disponible
- No se permiten envíos al mismo número de celular
- Si la transacción es exitosa:
  - Se descuenta el saldo del remitente
  - Se incrementa el saldo del destinatario
  - Se registra el movimiento en el historial de ambos usuarios
- Si la transacción falla:
  - Se muestra un mensaje de error claro
  - No se modifica el saldo
  - No se registra el movimiento

---

#  Test Cases

---

## ✅ TC-01: Envío de dinero exitoso

**Precondición:** Usuario A autenticado con saldo suficiente

**Datos de prueba:**
- Destinatario: Usuario B (registrado)
- Monto: $50.000 COP

**Pasos:**
1. Iniciar sesión como Usuario A
2. Ir a la opción "Enviar dinero"
3. Ingresar número de celular del Usuario B
4. Ingresar monto válido
5. Confirmar transacción

**Resultado esperado:**
- La transacción se realiza exitosamente
- El saldo del Usuario A se descuenta correctamente
- El saldo del Usuario B se incrementa correctamente
- El movimiento queda registrado en el historial de ambos usuarios

---

## ❌ TC-02: Monto menor al permitido

**Datos de prueba:**
- Monto: $3.000 COP

**Pasos:**
1. Ingresar monto menor al mínimo permitido
2. Intentar confirmar la transacción

**Resultado esperado:**
- Mensaje de error: "El monto mínimo permitido es $5.000 COP"
- La transacción no se realiza
- No hay cambios en el saldo

---

## ❌ TC-03: Monto mayor al permitido

**Datos de prueba:**
- Monto: $2.500.000 COP

**Pasos:**
1. Ingresar monto mayor al máximo permitido
2. Intentar confirmar la transacción

**Resultado esperado:**
- Mensaje de error: "El monto máximo permitido es $2.000.000 COP"
- La transacción no se realiza
- No hay cambios en el saldo

---

## ❌ TC-04: Saldo insuficiente

**Precondición:** Usuario A tiene $30.000 COP

**Datos de prueba:**
- Monto: $50.000 COP

**Pasos:**
1. Ingresar monto mayor al saldo disponible
2. Intentar confirmar la transacción

**Resultado esperado:**
- Mensaje de error: "Saldo insuficiente"
- La transacción no se realiza
- No hay cambios en el saldo

---

## ❌ TC-05: Envío al mismo número de celular

**Datos de prueba:**
- Número destino: mismo número del usuario logueado

**Pasos:**
1. Ingresar propio número de celular como destinatario
2. Ingresar un monto válido
3. Intentar confirmar la transacción

**Resultado esperado:**
- Mensaje de error: "No puedes enviarte dinero a ti mismo"
- La transacción no se realiza
- No hay cambios en el saldo

---

## ❌ TC-06: Usuario destino no registrado

**Datos de prueba:**
- Número de celular inexistente

**Pasos:**
1. Ingresar número no registrado
2. Ingresar monto válido
3. Intentar confirmar la transacción

**Resultado esperado:**
- Mensaje de error: "Usuario no encontrado"
- La transacción no se realiza
- No hay cambios en el saldo

---

## 🔁 TC-07: Registro correcto en historial

**Precondición:** Transacción exitosa realizada

**Pasos:**
1. Ejecutar una transacción exitosa
2. Revisar historial del usuario emisor
3. Revisar historial del usuario receptor

**Resultado esperado:**
- El movimiento aparece en el historial del emisor (débito)
- El movimiento aparece en el historial del receptor (crédito)

---

## ❌ TC-08: Fallo en transacción (error del sistema)

**Simulación:** error de red o backend

**Pasos:**
1. Intentar realizar una transacción
2. Forzar fallo del sistema

**Resultado esperado:**
- Mensaje de error claro para el usuario
- No se modifica ningún saldo
- No se registra la transacción en historial

---

# 🧪 Técnicas de Testing aplicadas

- Partición de equivalencia
- Análisis de valores límite
- Casos negativos
- Validación de reglas de negocio
- Testing de integración (usuario a usuario)

---

# 🧾 Tipos de testing

- Functional Testing
- Negative Testing
- Boundary Testing
- Integration Testing
- Data Integrity Testing
- UI Validation Testing
