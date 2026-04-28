# Visualizador de gatos (Vue)

Aplicación web construida con Vue 3 que consume una API pública de gatos y muestra información en tarjetas responsive.

## APIs utilizadas

- [The Cat API](https://api.thecatapi.com/)

La app obtiene los datos textuales desde la lista de razas y resuelve la imagen de cada tarjeta así:

1. **Datos de raza**:

Se llama a los diferentes elementos de la API y se les toma el nombre
2. **Imagen**:  
Toma la imagen de cada raza

Campos mostrados:

- Raza (`name`)
- Origen (`origin`)
- Descripción (`description`)

## Funcionalidades

- Carga inicial de todas las razas
- Tarjetas con imagen e información básica
- Manejo de estado de carga y errores
- Diseño responsive para móvil, tablet y PC

## Capturas de pantalla

Vista principal de Cat Explorer