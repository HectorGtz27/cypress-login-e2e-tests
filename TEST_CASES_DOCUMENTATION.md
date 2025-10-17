# Suite de Pruebas E2E - Página de Inicio de Sesión

## Flujo de Pruebas

### Casos de Prueba Detallados

#### ID: TC001 – Inicio de sesión exitoso
**HU asociadas:** HU-AUTH-01A – Inicio de sesión válido.

**Precondiciones:**
- El usuario existe y está activo en el sistema.
- Se conoce correo y contraseña válidos.
- La página de login está disponible y funcional.
- El navegador está configurado correctamente.

**Pasos:**
1. **Navegación inicial:** Abrir la URL de la plataforma en el navegador.
2. **Verificación de página:** Confirmar que la página de login se carga correctamente.
3. **Identificación de elementos:** Localizar el campo de email con ID "#email".
4. **Entrada de email:** En el campo "Email", ingresar "user@example.com".
5. **Verificación de email:** Confirmar que el email se ingresó correctamente.
6. **Identificación de contraseña:** Localizar el campo de contraseña con ID "#password".
7. **Entrada de contraseña:** En el campo "Contraseña", ingresar "CorrectPassword123".
8. **Verificación de contraseña:** Confirmar que la contraseña se ingresó correctamente.
9. **Identificación del botón:** Localizar el botón de login con ID "#login-btn".
10. **Acción de login:** Hacer clic en el botón "Entrar".
11. **Espera de procesamiento:** Esperar a que se procese la solicitud de login.
12. **Verificación de redirección:** Confirmar que la URL cambia a "/dashboard".
13. **Verificación de dashboard:** Confirmar que el elemento dashboard es visible.
14. **Verificación de mensaje:** Confirmar que aparece el mensaje "Bienvenido".

**Resultado esperado:** Se redirige al Dashboard y se muestra el mensaje de bienvenida.

---

#### ID: TC002 – Error con credenciales inválidas
**HU asociadas:** HU-AUTH-01B – Validación de credenciales incorrectas.

**Precondiciones:**
- El usuario existe en el sistema.
- Se conoce correo válido pero contraseña incorrecta.
- La página de login está disponible y funcional.
- El navegador está configurado correctamente.

**Pasos:**
1. **Navegación inicial:** Abrir la URL de la plataforma en el navegador.
2. **Verificación de página:** Confirmar que la página de login se carga correctamente.
3. **Identificación de elementos:** Localizar el campo de email con ID "#email".
4. **Entrada de email:** En el campo "Email", ingresar "user@example.com".
5. **Verificación de email:** Confirmar que el email se ingresó correctamente.
6. **Identificación de contraseña:** Localizar el campo de contraseña con ID "#password".
7. **Entrada de contraseña incorrecta:** En el campo "Contraseña", ingresar "WrongPassword".
8. **Verificación de contraseña:** Confirmar que la contraseña incorrecta se ingresó.
9. **Identificación del botón:** Localizar el botón de login con ID "#login-btn".
10. **Acción de login:** Hacer clic en el botón "Entrar".
11. **Espera de procesamiento:** Esperar a que se procese la solicitud de login.
12. **Verificación de error:** Confirmar que aparece el mensaje de error.
13. **Verificación de mensaje específico:** Confirmar que el mensaje contiene "Credenciales inválidas".
14. **Verificación de URL:** Confirmar que la URL NO cambia a "/dashboard".
15. **Verificación de dashboard:** Confirmar que el elemento dashboard NO es visible.
16. **Verificación de campos:** Confirmar que los campos mantienen los valores ingresados.

**Resultado esperado:** Se muestra mensaje de error "Credenciales inválidas" y no se redirige al Dashboard.

---

#### ID: TC003 – Error con campos vacíos
**HU asociadas:** HU-AUTH-01C – Validación de campos obligatorios.

**Precondiciones:**
- La página de login está disponible y funcional.
- Los campos de email y contraseña están vacíos.
- El navegador está configurado correctamente.

**Pasos:**
1. **Navegación inicial:** Abrir la URL de la plataforma en el navegador.
2. **Verificación de página:** Confirmar que la página de login se carga correctamente.
3. **Identificación de elementos:** Localizar el campo de email con ID "#email".
4. **Verificación de campo vacío:** Confirmar que el campo de email está vacío.
5. **Identificación de contraseña:** Localizar el campo de contraseña con ID "#password".
6. **Verificación de campo vacío:** Confirmar que el campo de contraseña está vacío.
7. **Identificación del botón:** Localizar el botón de login con ID "#login-btn".
8. **Acción de login sin datos:** Hacer clic en el botón "Entrar" sin llenar los campos.
9. **Espera de validación:** Esperar a que se ejecute la validación de campos.
10. **Verificación de error:** Confirmar que aparece el mensaje de error.
11. **Verificación de mensaje específico:** Confirmar que el mensaje contiene "Por favor llena todos los campos".
12. **Verificación de URL:** Confirmar que la URL NO cambia a "/dashboard".
13. **Verificación de dashboard:** Confirmar que el elemento dashboard NO es visible.
14. **Verificación de campos vacíos:** Confirmar que los campos permanecen vacíos.
15. **Verificación de estado:** Confirmar que el usuario permanece en la página de login.

**Resultado esperado:** Se muestra mensaje de error "Por favor llena todos los campos" y no se redirige al Dashboard.

---

## Fragmentos de Código

### Estructura Principal de la Suite
```javascript
describe('Suite de Pruebas E2E - Inicio de Sesión', () => {
  
  beforeEach(() => {
    cy.visit('./login.html');
  });

  // Casos de prueba aquí...
});
```

### Comandos Cypress Utilizados

#### Navegación
```javascript
cy.visit('./login.html');  // Navegar a la página
```

#### Selección de Elementos
```javascript
cy.get('#email');          // Campo de email
cy.get('#password');       // Campo de contraseña
cy.get('#login-btn');      // Botón de login
cy.get('#error-message');  // Mensaje de error
cy.get('#dashboard');      // Panel de dashboard
```

#### Interacciones
```javascript
cy.get('#email').type(userData.validUser.email);
cy.get('#password').type(userData.validUser.password);
cy.get('#login-btn').click();
```

#### Aserciones y Validaciones
```javascript
// Verificar URL
cy.url().should('include', '/dashboard');
cy.url().should('not.include', '/dashboard');

// Verificar visibilidad de elementos
cy.get('#dashboard').should('be.visible');
cy.get('#dashboard').should('not.be.visible');
cy.get('#error-message').should('be.visible');
cy.get('#error-message').should('not.be.visible');

// Verificar contenido de texto
cy.get('h1').should('contain', 'Bienvenido');
cy.get('#error-message').should('contain', 'Credenciales inválidas');

// Verificar múltiples condiciones
cy.get('#error-message')
  .should('be.visible')
  .and('contain', 'Credenciales inválidas');
```

### Uso de Fixtures
```javascript
cy.fixture('users').then((userData) => {
  cy.get('#email').type(userData.validUser.email);
  cy.get('#password').type(userData.validUser.password);
});
```

## Datos de Prueba (users.json)
```json
{
  "validUser": {
    "email": "user@example.com",
    "password": "CorrectPassword123"
  },
  "invalidUser": {
    "email": "user@example.com",
    "password": "WrongPassword"
  }
}
```

## Resultados Esperados Detallados

### Resultados Esperados por Caso de Prueba

#### Caso 1: Inicio de Sesión Exitoso
**Estado:** ✅ **PASAR**
**Tiempo de ejecución:** ~1000ms

**Resultados específicos:**
- ✅ URL cambia de `./login.html` a `/dashboard`
- ✅ Elemento `#dashboard` se vuelve visible
- ✅ Elemento `#login-container` se oculta
- ✅ Título `h1` contiene texto "Bienvenido"
- ✅ Mensaje de error `#error-message` NO es visible
- ✅ No se muestran errores en consola

**Captura de pantalla esperada:**
```
┌─────────────────────────────────────┐
│            Bienvenido               │
│                                     │
│  Has iniciado sesión correctamente. │
└─────────────────────────────────────┘
```

#### Caso 2: Error con Credenciales Inválidas
**Estado:** ✅ **PASAR**
**Tiempo de ejecución:** ~800ms

**Resultados específicos:**
- ✅ URL permanece en `./login.html` (NO cambia a `/dashboard`)
- ✅ Elemento `#dashboard` NO es visible
- ✅ Elemento `#login-container` permanece visible
- ✅ Mensaje de error `#error-message` se vuelve visible
- ✅ Mensaje de error contiene texto "Credenciales inválidas"
- ✅ Campos de email y password mantienen los valores ingresados

**Captura de pantalla esperada:**
```
┌─────────────────────────────────────┐
│         Inicia sesión               │
│                                     │
│  [user@example.com        ]         │
│  [****************        ]         │
│                                     │
│        [Entrar]                     │
│                                     │
│  Credenciales inválidas             │
└─────────────────────────────────────┘
```

#### Caso 3: Error con Campos Vacíos
**Estado:** ✅ **PASAR**
**Tiempo de ejecución:** ~150ms

**Resultados específicos:**
- ✅ URL permanece en `./login.html` (NO cambia a `/dashboard`)
- ✅ Elemento `#dashboard` NO es visible
- ✅ Elemento `#login-container` permanece visible
- ✅ Mensaje de error `#error-message` se vuelve visible
- ✅ Mensaje de error contiene texto "Por favor llena todos los campos"
- ✅ Campos de email y password permanecen vacíos

**Captura de pantalla esperada:**
```
┌─────────────────────────────────────┐
│         Inicia sesión               │
│                                     │
│  [                    ]             │
│  [                    ]             │
│                                     │
│        [Entrar]                     │
│                                     │
│  Por favor llena todos los campos   │
└─────────────────────────────────────┘
```

### Logs de Ejecución Esperados

#### Log de Consola para Caso Exitoso
```
✓ Inicia sesión exitosamente con credenciales válidas
  - cy.visit() → Navegación exitosa a ./login.html
  - cy.fixture() → Datos cargados correctamente
  - cy.get('#email').type() → Email ingresado: user@example.com
  - cy.get('#password').type() → Password ingresado: [oculto]
  - cy.get('#login-btn').click() → Botón clickeado
  - cy.url().should() → URL verificada: /dashboard ✓
  - cy.get('#dashboard').should() → Dashboard visible ✓
  - cy.get('h1').should() → Título verificado: "Bienvenido" ✓
  - cy.get('#error-message').should() → Error no visible ✓
```

#### Log de Consola para Caso de Error
```
✓ Muestra error con credenciales inválidas
  - cy.visit() → Navegación exitosa a ./login.html
  - cy.fixture() → Datos cargados correctamente
  - cy.get('#email').type() → Email ingresado: user@example.com
  - cy.get('#password').type() → Password ingresado: [oculto]
  - cy.get('#login-btn').click() → Botón clickeado
  - cy.get('#error-message').should() → Error visible ✓
  - cy.get('#error-message').should() → Mensaje verificado: "Credenciales inválidas" ✓
  - cy.url().should() → URL verificada: NO /dashboard ✓
  - cy.get('#dashboard').should() → Dashboard no visible ✓
```

## Resultados de Ejecución

### Resumen de Pruebas Ejecutadas
```
Suite de Pruebas E2E - Inicio de Sesión
  ✓ Inicia sesión exitosamente con credenciales válidas (1043ms)
  ✓ Muestra error con credenciales inválidas (776ms)
  ✓ Muestra error cuando los campos están vacíos (153ms)

3 passing (2s)
```

### Métricas de Rendimiento
- **Total de pruebas:** 3
- **Pruebas exitosas:** 3
- **Pruebas fallidas:** 0
- **Tiempo total de ejecución:** 2 segundos
- **Tasa de éxito:** 100%

