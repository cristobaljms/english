## MODIFIED Requirements

### Requirement: Navegación global persistente
El sistema MUST mantener la misma navegación global en las páginas de práctica y de guías y SHALL conservarla visible durante el desplazamiento. La navegación global MUST NOT incluir un control de tema.

#### Scenario: Desplazarse por una guía
- **WHEN** el usuario desplaza un capítulo extenso
- **THEN** conserva acceso al nombre del producto, Practice y Guides, sin control de tema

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
