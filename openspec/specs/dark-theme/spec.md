# dark-theme Specification

## Purpose
Definir el tema visual oscuro único de la aplicación y la ausencia de cambio de tema.

## Requirements
### Requirement: Tema oscuro único
El sistema MUST renderizar todas las páginas con una única paleta oscura y MUST declarar `color-scheme: dark`, independientemente de la preferencia de color del sistema operativo o del navegador.

#### Scenario: Sistema con preferencia clara
- **WHEN** el usuario abre la aplicación con `prefers-color-scheme: light`
- **THEN** la aplicación se muestra con la paleta oscura

#### Scenario: Carga inicial
- **WHEN** el usuario carga cualquier página
- **THEN** la primera pintura ya usa la paleta oscura, sin parpadeo de un tema claro

### Requirement: Sin cambio de tema
El sistema MUST NOT ofrecer controles para cambiar de tema y MUST ignorar cualquier preferencia de tema almacenada previamente en el navegador.

#### Scenario: Preferencia clara almacenada
- **WHEN** el navegador conserva una preferencia de tema claro de una versión anterior
- **THEN** la aplicación se muestra con la paleta oscura

#### Scenario: Revisar la navegación global
- **WHEN** el usuario inspecciona la navegación global
- **THEN** no encuentra ningún control para alternar entre modo claro y oscuro

