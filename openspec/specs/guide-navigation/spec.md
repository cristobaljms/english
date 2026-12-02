## Purpose

Definir el centro de guías, la navegación global y local de la teoría y la compatibilidad con las URLs anteriores.
## Requirements
### Requirement: Centro de guías modular
El sistema SHALL ofrecer un centro de guías que presente B1, B2, C1, C2 y Software Engineering y permita abrir la portada independiente de cada módulo.

#### Scenario: Abrir el centro de guías
- **WHEN** el usuario navega a `/reference/guides`
- **THEN** puede identificar y abrir cualquiera de los cinco módulos

### Requirement: Ruta independiente por capítulo
El sistema MUST publicar cada capítulo mediante una URL estable formada por módulo y capítulo, y MUST renderizar únicamente el contenido del capítulo seleccionado.

#### Scenario: Abrir capítulo directamente
- **WHEN** el usuario abre `/reference/guides/b2/modal-verbs`
- **THEN** el sistema muestra el capítulo de modales B2 con su navegación local

#### Scenario: Abrir capítulo inexistente
- **WHEN** el usuario solicita un módulo o capítulo no registrado
- **THEN** el sistema responde con su estado de recurso no encontrado

### Requirement: Navegación global persistente
El sistema MUST mantener la misma navegación global en las páginas de práctica y de guías y SHALL conservarla visible durante el desplazamiento. La navegación global MUST NOT incluir un control de tema.

#### Scenario: Desplazarse por una guía
- **WHEN** el usuario desplaza un capítulo extenso
- **THEN** conserva acceso al nombre del producto, Practice y Guides, sin control de tema

### Requirement: Navegación local responsive
Cada capítulo SHALL presentar breadcrumbs, acceso a los demás capítulos del módulo y una tabla de contenidos del capítulo actual mediante controles utilizables en escritorio y móvil.

#### Scenario: Navegar en escritorio
- **WHEN** el usuario abre un capítulo en un viewport de escritorio
- **THEN** puede cambiar de capítulo y saltar a una subsección sin regresar a la portada

#### Scenario: Navegar en móvil
- **WHEN** el usuario abre un capítulo en un viewport móvil
- **THEN** puede acceder al temario y a las subsecciones sin desplazamiento horizontal obligatorio

### Requirement: Compatibilidad de rutas anteriores
El sistema MUST conservar acceso desde las URLs de guías anteriores mediante redirección cuando exista un destino inequívoco o mediante una transición explícita cuando la colección anterior se divida entre varios módulos. Cada URL de capítulo publicada anteriormente con un slug en español MUST redirigir de forma permanente al capítulo equivalente con slug en inglés, y las redirecciones heredadas MUST apuntar directamente al destino final sin cadenas de redirección.

#### Scenario: Abrir colección combinada anterior
- **WHEN** el usuario abre una URL anterior de B1-B2 o C1-C2
- **THEN** el sistema ofrece acceso explícito a los nuevos módulos correspondientes sin seleccionar silenciosamente un nivel incorrecto

#### Scenario: Abrir capítulo con slug en español
- **WHEN** el usuario abre `/reference/guides/b1/tiempos-verbales-basicos`
- **THEN** el sistema redirige permanentemente a `/reference/guides/b1/basic-verb-tenses`

#### Scenario: Abrir referencia heredada
- **WHEN** el usuario abre `/reference/agile-status-updates`
- **THEN** el sistema redirige en un solo paso a `/reference/guides/software-engineering/agile-communication`

