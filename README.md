# El Puente Web

> Documento matriz para la estrategia, diseño, contenido y evolución de la plataforma digital de El Puente.

**Estado:** definición inicial  
**Versión:** 1.0  
**Última actualización:** 15 de septiembre de 2026  
**Alcance actual:** landing page informativa, educativa, aspiracional y orientada a generar solicitudes de compra.

---

## 1. Propósito de este documento

Este README es la fuente central de verdad del proyecto web de El Puente. Su función es concentrar la visión comercial, el posicionamiento, la experiencia del usuario, la arquitectura de información, el alcance técnico y las fases de desarrollo.

Debe servir para:

- mantener alineados el negocio, el diseño, el contenido y el desarrollo;
- tomar decisiones sin perder la idea central del proyecto;
- diferenciar el MVP de las funciones futuras;
- evitar que el sitio se convierta en un catálogo sin estrategia;
- documentar cambios, decisiones y aprendizajes;
- facilitar la incorporación de futuros colaboradores.

Este documento evolucionará junto con el producto. Toda decisión importante deberá actualizarse aquí antes o al mismo tiempo que se implemente.

---

## 2. Contexto del negocio

El Puente es una importadora que conecta a clientes en Guatemala con el mercado estadounidense. Su valor no se limita al transporte de productos: ayuda a descubrir opciones, evaluar oportunidades, entender temporadas comerciales, cotizar compras y gestionar su importación.

El modelo comercial funciona mediante cajas o ciclos de compra con fechas de cierre y envío. Los clientes pueden solicitar productos específicos, aprovechar recomendaciones seleccionadas por El Puente o comprar durante temporadas importantes de Estados Unidos.

La operación contempla:

- búsqueda y evaluación de productos;
- cotización antes de confirmar la compra;
- gestión del pedido en tiendas estadounidenses;
- consolidación e importación a Guatemala;
- puntos de entrega físicos;
- envíos nacionales cuando el cliente los solicita.

### Posicionamiento que se debe proteger

El Puente no debe presentarse como un revendedor tradicional ni como una tienda con inventario limitado.

> **El Puente es la interfaz entre el consumidor guatemalteco y el mercado estadounidense.**

La marca no vende únicamente productos. Da acceso a otro mercado y aporta criterio para comprar mejor dentro de él.

---

## 3. Visión del producto

Crear la plataforma de referencia en Guatemala para descubrir qué comprar en Estados Unidos, cuándo conviene comprarlo y cómo traerlo de forma clara y confiable mediante El Puente.

### Promesa central

> **Compra mejor. Compra en Estados Unidos.**
>
> Descubre productos, tendencias y ofertas de las mejores tiendas de EE. UU. Nosotros te ayudamos a traerlos a Guatemala.

### Tesis estratégica

La mayoría de los servicios de importación comienza cuando el cliente ya posee un enlace. El Puente debe comenzar antes, ayudándolo a descubrir posibilidades y desarrollar intención de compra.

La experiencia se organiza en tres capas:

1. **Descubrimiento:** ¿qué puedo comprar y qué vale la pena conocer?
2. **Educación:** ¿por qué, dónde y cuándo me conviene comprarlo?
3. **Transacción:** ¿cómo lo cotizo y lo importo con El Puente?

Todas las páginas y funciones futuras deben fortalecer al menos una de estas capas.

---

## 4. Objetivos

### Objetivo principal del MVP

Convertir visitantes interesados en compras de Estados Unidos en solicitudes de cotización calificadas.

### Objetivos secundarios

- explicar de forma sencilla cómo funciona El Puente;
- crear demanda mediante productos, problemas, tendencias y oportunidades;
- comunicar próximas cajas y fechas relevantes;
- educar sobre temporadas comerciales estadounidenses;
- fortalecer la confianza y el posicionamiento de la marca;
- construir una base escalable para cuentas, cotizaciones, pedidos y seguimiento;
- crear contenido que pueda atraer visitas recurrentes y tráfico orgánico.

### Lo que el MVP no busca hacer

- operar como ecommerce completo;
- mantener inventario propio dentro del sitio;
- replicar catálogos enteros de tiendas estadounidenses;
- mostrar diez comercios en tiempo real mediante scraping;
- procesar pagos o checkout;
- crear cuentas de cliente;
- ofrecer seguimiento automático de pedidos;
- prometer que todos los productos son más baratos al importarlos.

---

## 5. Audiencias principales

### 5.1 Cliente con un producto identificado

Ya tiene un enlace, una captura o el nombre del producto y necesita una cotización clara.

**Necesidad principal:** enviar su solicitud rápidamente.  
**Conversión esperada:** solicitud de cotización.

### 5.2 Cliente con una necesidad, pero sin producto definido

Busca resolver algo —por ejemplo, comprar skincare, zapatos, tecnología o un regalo— pero necesita orientación.

**Necesidad principal:** descubrir opciones confiables.  
**Conversión esperada:** explorar recomendaciones y luego solicitar ayuda.

### 5.3 Cliente orientado a tendencias

Quiere conocer lanzamientos, productos virales, ediciones especiales y best sellers disponibles en Estados Unidos.

**Necesidad principal:** novedad y selección relevante.  
**Conversión esperada:** abrir un producto o campaña y cotizarlo.

### 5.4 Cliente orientado al ahorro

Quiere aprovechar Black Friday, Prime Day, liquidaciones o eventos de marcas específicas.

**Necesidad principal:** saber cuándo comprar y qué promociones valen la pena.  
**Conversión esperada:** guardar una fecha, regresar al sitio o solicitar cotización.

### 5.5 Cliente que necesita confianza

No ha importado antes o desconoce el proceso, los tiempos y la forma de entrega.

**Necesidad principal:** claridad, prueba de legitimidad y expectativas realistas.  
**Conversión esperada:** entender el proceso y contactar a El Puente.

---

## 6. Principios del producto

1. **La propuesta de valor aparece antes que la logística.** Primero se comunica el beneficio; después, el proceso.
2. **El sitio crea intención, no solo la recibe.** Las tendencias, guías y oportunidades deben ayudar al visitante a descubrir una necesidad.
3. **La selección es más valiosa que la cantidad.** Una recomendación explicada supera a cientos de productos sin contexto.
4. **Cada página debe conducir a una acción.** Explorar, aprender, revisar una caja o solicitar cotización.
5. **La confianza depende de la claridad.** Precios, condiciones, fechas y limitaciones no deben ocultarse.
6. **El criterio forma parte del servicio.** También se debe explicar cuándo una compra no conviene.
7. **Diseñar hoy para crecer mañana.** El MVP será sencillo, pero su estructura debe admitir automatización, cuentas y pedidos.
8. **Móvil primero.** La experiencia principal se diseñará para clientes que llegan desde Instagram, WhatsApp y otros canales móviles.

---

## 7. Arquitectura de información

```text
/
├── explorar/
│   ├── amazon/
│   ├── sephora/
│   ├── nike/
│   ├── apple/
│   └── otras-tiendas/
├── oportunidades/
├── calendario/
│   ├── prime-day/
│   ├── black-friday/
│   └── eventos-y-lanzamientos/
├── como-funciona/
├── guias/
├── cajas/
├── nosotros/
└── solicitar-producto/
```

Rutas futuras:

```text
/cuenta/
/cotizaciones/
/pedidos/
/seguimiento/
/favoritos/
/checkout/
```

### Navegación inicial recomendada

- Explorar
- Oportunidades
- Calendario
- Cómo funciona
- Guías
- Próximas cajas
- Solicitar producto

En móvil, el botón **Solicitar producto** debe permanecer accesible y visualmente prioritario.

---

## 8. Estructura de la página principal

La página de inicio debe responder estas preguntas en orden:

1. ¿Por qué debería interesarme?
2. ¿Qué puedo comprar mediante El Puente?
3. ¿Por qué comprar en Estados Unidos?
4. ¿Cómo funciona el proceso?
5. ¿Cómo puedo empezar ahora?

### 8.1 Hero

**Objetivo:** comunicar la promesa en pocos segundos.

**Título base:**

> Compra mejor. Compra en Estados Unidos.

**Texto de apoyo:**

> Descubre productos, tendencias y ofertas de las mejores tiendas de EE. UU. Nosotros te ayudamos a traerlos a Guatemala.

**CTA principal:** Buscar un producto  
**CTA secundario:** Ver cómo funciona

El hero no debe abrir con una explicación extensa sobre importación, tarifas o transporte.

### 8.2 Solicitud rápida

**Título:** ¿Qué estás buscando en Estados Unidos?

Campo principal con ejemplo:

> Unos New Balance 530, skincare de Sephora, una laptop, un regalo…

**CTA:** Enviar solicitud

Este bloque debe aparecer temprano porque captura intención sin exigir que el usuario comprenda todo el sitio.

### 8.3 Explora Estados Unidos

**Título:** Lo mejor de Estados Unidos, en un solo lugar.

Tiendas iniciales sugeridas:

- Amazon
- Sephora
- Nike
- Apple
- Target
- Walmart
- Ulta Beauty
- Best Buy
- Zara
- Adidas

Las tiendas no se presentarán como espejos completos de sus catálogos. Cada una mostrará selecciones editoriales bajo etiquetas como:

- Tendencia
- Más vendido
- Vale la pena
- Oferta actual
- Recomendado por El Puente

### 8.4 ¿Por qué comprar en Estados Unidos?

Beneficios a explicar:

- **Mayor variedad:** modelos, colores y ediciones que no siempre llegan a Guatemala.
- **Mejores temporadas promocionales:** acceso a eventos comerciales importantes.
- **Lanzamientos anticipados:** productos disponibles antes que en otros mercados.
- **Productos exclusivos:** colecciones y sets creados para el mercado estadounidense.
- **Ahorro potencial:** algunos productos pueden convenir aun después de considerar la importación.

La palabra *potencial* es importante. La web no debe afirmar que importar siempre es más barato.

### 8.5 Oportunidades actuales

**Título:** Vale la pena comprarlo ahora.

Cada tarjeta debe incluir:

- tienda;
- producto o campaña;
- precio u oferta cuando sea verificable;
- vigencia;
- explicación breve de por qué se recomienda;
- CTA para cotizar.

La recomendación editorial es el elemento diferencial. No basta con mostrar un porcentaje de descuento.

### 8.6 Calendario de compras

**Título:** El Calendario de Compras.

El calendario debe mostrar temporadas, eventos y lanzamientos relevantes, por ejemplo:

- enero: rebajas de inicio de año;
- febrero: colecciones de San Valentín;
- marzo–abril: promociones de primavera;
- julio: Prime Day;
- agosto–septiembre: regreso a clases y lanzamientos tecnológicos;
- noviembre: Black Friday y Cyber Monday;
- diciembre: promociones y colecciones navideñas.

Cada evento podrá evolucionar hacia una guía con:

- qué es;
- fechas confirmadas o estimadas;
- tiendas participantes;
- categorías que suelen recibir descuentos;
- recomendaciones de El Puente;
- fecha límite de la caja correspondiente.

### 8.7 Próximas cajas

La caja vigente debe incluir:

- número o nombre de la caja;
- estado: próxima, abierta, cerrada, en tránsito o entregada;
- fecha de apertura;
- fecha límite para pedidos;
- fecha estimada de envío;
- observaciones necesarias;
- CTA para comprar en esa caja.

La urgencia debe basarse en fechas reales, no en contadores artificiales.

### 8.8 Cómo funciona

**Título:** Comprar en Estados Unidos nunca debería sentirse complicado.

1. **Encuentra algo.** Comparte un producto o pídenos ayuda para encontrarlo.
2. **Te cotizamos.** Revisamos el producto, la tienda, el precio y la logística.
3. **Confirmas tu compra.** Realizas el pago y gestionamos el pedido.
4. **Lo traemos a Guatemala.** Tu compra viaja con la próxima caja disponible.
5. **Lo recibes.** Recoge en un punto disponible o solicita envío nacional.

### 8.9 Aprende a comprar mejor

Área editorial orientada a decisiones prácticas, no a publicaciones corporativas genéricas.

Temas iniciales:

- Cómo aprovechar Black Friday desde Guatemala
- Qué vale la pena comprar durante Prime Day
- Cómo elegir la talla correcta en tiendas de EE. UU.
- Cinco cosas que revisamos antes de recomendar una compra
- Cuándo no vale la pena importar un producto
- Cómo identificar una oferta real
- Qué revisar antes de comprar tecnología en Estados Unidos

### 8.10 Somos El Puente

**Texto base:**

> Conectamos Guatemala con el mercado estadounidense. Buscamos productos, evaluamos oportunidades de compra, gestionamos pedidos y consolidamos importaciones para que nuestros clientes puedan acceder a miles de productos disponibles en Estados Unidos.

**Idea de cierre:**

> No vendemos únicamente productos. Te damos acceso a otro mercado.

### 8.11 Solicitud completa de producto

El formulario debe solicitar únicamente información útil para cotizar:

- producto o descripción;
- enlace de la tienda, opcional;
- imagen de referencia, opcional;
- talla, color o variante, cuando aplique;
- cantidad;
- presupuesto, opcional;
- nombre;
- WhatsApp;
- método de entrega preferido, si ya lo conoce;
- autorización para ser contactado.

**CTA:** Solicitar cotización

Después del envío, el cliente debe ver una confirmación clara con el tiempo estimado de respuesta y un acceso directo a WhatsApp si corresponde.

---

## 9. Flujos críticos

### Flujo A: el cliente ya tiene un enlace

1. Entra desde Instagram, Google o WhatsApp.
2. Selecciona **Solicitar producto**.
3. Pega el enlace y agrega las variantes necesarias.
4. Comparte sus datos de contacto.
5. Recibe confirmación.
6. El equipo procesa la solicitud y responde por el canal establecido.

### Flujo B: el cliente aún no sabe qué comprar

1. Llega a la página principal.
2. Explora una tienda, categoría, guía u oportunidad.
3. Comprende por qué el producto puede ser relevante.
4. Abre la recomendación.
5. Solicita cotización.

### Flujo C: el cliente espera una temporada

1. Consulta el calendario.
2. Abre el evento correspondiente.
3. Revisa fechas, tiendas y categorías.
4. Consulta la caja relacionada.
5. Solicita una compra o regresa cuando inicia la promoción.

### Flujo D: el cliente necesita confianza

1. Revisa cómo funciona.
2. Consulta quiénes somos, entregas, preguntas frecuentes y políticas.
3. Comprende los tiempos y responsabilidades.
4. Envía una solicitud con expectativas realistas.

---

## 10. Modelo inicial de contenido

### Producto recomendado

```yaml
id: string
nombre: string
slug: string
tienda: string
categoria: string
descripcion_corta: string
imagen: url
enlace_oficial: url
precio_referencia: number | null
moneda: USD
precio_verificado_en: datetime | null
etiquetas: [tendencia, bestseller, oferta, recomendado]
por_que_lo_recomendamos: string
estado: publicado | borrador | archivado
destacado: boolean
```

### Tienda

```yaml
id: string
nombre: string
slug: string
logo: url
descripcion: string
enlace_oficial: url
categorias_destacadas: string[]
estado: activa | oculta
```

### Evento comercial

```yaml
id: string
nombre: string
slug: string
fecha_inicio: date | null
fecha_fin: date | null
fecha_confirmada: boolean
descripcion: string
tiendas: string[]
categorias_recomendadas: string[]
caja_relacionada: string | null
estado: proximo | activo | finalizado
```

### Caja

```yaml
id: string
nombre: string
fecha_apertura: date
fecha_cierre: date
fecha_envio_estimada: date | null
fecha_entrega_estimada: date | null
estado: proxima | abierta | cerrada | en_transito | entregada
nota_publica: string | null
```

### Guía

```yaml
id: string
titulo: string
slug: string
resumen: string
contenido: rich_text
imagen_portada: url
autor: string
fecha_publicacion: date
fecha_actualizacion: date
evento_relacionado: string | null
productos_relacionados: string[]
estado: borrador | publicado | archivado
```

### Solicitud de cotización

```yaml
id: string
fecha: datetime
producto_descripcion: string
enlace: url | null
imagen: url | null
variante: string | null
cantidad: number
presupuesto_gtq: number | null
nombre_cliente: string
whatsapp: string
entrega_preferida: string | null
origen: homepage | producto | tienda | guia | calendario | directo
estado: nueva | revisando | cotizada | confirmada | descartada
```

---

## 11. Estrategia de información en tiempo real

Mostrar diez tiendas en tiempo real no forma parte del MVP. Las tiendas poseen condiciones distintas: APIs, programas de afiliados, restricciones de acceso, inventario, variantes, precios por ubicación y medidas contra extracción automatizada.

La evolución recomendada es:

### Fase manual

- colecciones seleccionadas por el equipo;
- enlaces oficiales;
- precios con fecha de verificación;
- oportunidades publicadas con vigencia;
- actualización sencilla desde un gestor de contenido.

### Fase semiautomatizada

- feeds oficiales o de afiliados donde estén disponibles;
- sincronización de productos seleccionados;
- alertas internas ante cambios de precio;
- revisión humana antes de publicar.

### Fase automatizada

- monitoreo de precios;
- detección de ofertas;
- inventario y variantes cuando la fuente lo permita;
- recomendaciones personalizadas;
- alertas basadas en intereses.

Principio obligatorio: no construir integraciones mediante scraping frágil cuando una fuente oficial o un proceso editorial produzca un resultado más confiable.

---

## 12. Fases de desarrollo

### Fase 0 — Definición

- validar este documento matriz;
- confirmar identidad visual y recursos disponibles;
- definir tiendas y categorías iniciales;
- acordar los datos necesarios para cotizar;
- elegir el canal de recepción y seguimiento de solicitudes;
- definir políticas, preguntas frecuentes y tiempos de respuesta.

### Fase 1 — MVP de conversión

- página principal completa;
- próxima caja;
- sección Cómo funciona;
- bloque de tiendas destacadas;
- oportunidades seleccionadas manualmente;
- formulario de solicitud;
- contacto por WhatsApp;
- página Nosotros;
- políticas, privacidad y preguntas frecuentes;
- medición básica de conversiones;
- diseño adaptable a móvil y escritorio.

### Fase 1.5 — Centro de contenido

- guías editoriales;
- calendario anual;
- páginas individuales de eventos;
- páginas de tienda;
- categorías y filtros básicos;
- gestor de contenido para productos, guías y cajas;
- base SEO técnica.

### Fase 2 — Operación conectada

- panel interno para gestionar solicitudes;
- historial y estados de cotizaciones;
- correos o mensajes automáticos;
- integración con una fuente de datos operativa;
- carga y actualización semiautomática de productos;
- seguimiento de origen y calidad de prospectos.

### Fase 3 — Plataforma de cliente

- cuentas;
- cotizaciones guardadas;
- pedidos;
- seguimiento;
- favoritos;
- avisos de caja y eventos;
- recomendaciones personalizadas.

### Fase 4 — Transacción digital

- checkout cuando el modelo operativo esté suficientemente maduro;
- pagos;
- cálculo de importación cuando sea confiable;
- confirmación automatizada;
- reglas por categoría, tienda y tipo de producto.

---

## 13. Recomendación técnica inicial

La tecnología debe favorecer velocidad, facilidad de mantenimiento y crecimiento gradual.

### Base sugerida

- **Framework:** Next.js con TypeScript.
- **Estilos:** Tailwind CSS o un sistema de componentes equivalente.
- **Contenido inicial:** archivos estructurados o un CMS ligero.
- **Base de datos:** posponerla hasta que las solicitudes, cuentas o pedidos la justifiquen; si se necesita temprano, usar PostgreSQL mediante un servicio administrado.
- **Formularios:** endpoint seguro con validación, control de spam y notificación al equipo.
- **Imágenes:** formatos modernos, compresión y carga adaptable.
- **Analítica:** medición respetuosa de privacidad y eventos de conversión.
- **Despliegue:** plataforma compatible con Next.js y dominio propio.

La selección final dependerá del presupuesto, del responsable de mantenimiento y de las herramientas que ya utilice la operación.

### Requisitos técnicos no negociables

- diseño responsive;
- buen rendimiento en redes móviles;
- accesibilidad básica WCAG;
- etiquetas SEO y metadatos sociales;
- URLs legibles;
- formularios validados en cliente y servidor;
- protección contra spam y abuso;
- variables sensibles fuera del repositorio;
- estados de carga, éxito y error;
- registro de errores;
- contenido editable sin modificar componentes complejos.

---

## 14. Dirección visual y de marca

La experiencia debe sentirse minimalista, premium y profesional, sin perder cercanía.

### Principios visuales

- uso generoso de espacio en blanco;
- tipografía Montserrat con jerarquías claras;
- fotografías de producto amplias y cuidadas;
- paleta propia de El Puente aplicada con moderación;
- composición editorial, no apariencia de marketplace saturado;
- animaciones breves con una función clara;
- tarjetas con información suficiente y sin ruido;
- consistencia con las campañas de Instagram, adaptada a lectura web.

### Tono verbal

- claro;
- directo;
- útil;
- aspiracional sin exageraciones;
- transparente sobre precios, tiempos y condiciones;
- experto sin sonar distante.

### Evitar

- lenguaje corporativo genérico;
- promesas absolutas de ahorro;
- falsa escasez;
- exceso de insignias, contadores o ventanas emergentes;
- titulares que describen únicamente la logística;
- listas interminables de productos sin una razón para recomendarlos.

---

## 15. SEO y distribución

El sitio debe convertir el conocimiento comercial de El Puente en contenido encontrable y reutilizable.

### Grupos de contenido

- temporadas: Black Friday, Prime Day, Cyber Monday;
- tiendas: Sephora, Amazon, Nike, Apple y otras;
- categorías: belleza, moda, tecnología, hogar y regalos;
- dudas de compra: tallas, compatibilidad, garantías y ofertas;
- logística: cómo comprar, tiempos, cajas y entregas.

### Distribución cruzada

Cada guía u oportunidad debe poder convertirse en:

- carrusel de Instagram;
- historia;
- reel breve;
- mensaje de WhatsApp;
- enlace para responder preguntas frecuentes;
- bloque de correo o campaña futura.

El sitio será el origen estable del contenido; las redes sociales funcionarán como canales de descubrimiento.

---

## 16. Analítica y métricas

### Conversión principal

- solicitudes de cotización completadas.

### Métricas del embudo

- visitas a la página principal;
- clics en Buscar un producto;
- formularios iniciados;
- formularios completados;
- clics hacia WhatsApp;
- cotizaciones emitidas;
- cotizaciones confirmadas;
- compras por origen de tráfico.

### Métricas de descubrimiento

- productos y tiendas más vistos;
- oportunidades con más clics;
- categorías con mayor interés;
- búsquedas o solicitudes sin resultados disponibles.

### Métricas educativas

- visitas a guías;
- porcentaje de lectura o profundidad de desplazamiento;
- clics desde una guía hacia una solicitud;
- visitas recurrentes al calendario;
- páginas que generan conversiones asistidas.

### Indicadores operativos

- tiempo medio de respuesta;
- porcentaje de solicitudes que pueden cotizarse;
- tasa de aceptación de cotizaciones;
- razones frecuentes de abandono o descarte;
- calidad de la información recibida en el formulario.

### Eventos mínimos a instrumentar

```text
view_home
click_primary_cta
start_quote_request
submit_quote_request
click_whatsapp
view_store
view_product
view_guide
view_calendar_event
view_box
```

---

## 17. Operación y gobierno del contenido

La web requiere responsables y ritmos de actualización. Publicarla sin un proceso editorial reducirá rápidamente su credibilidad.

### Responsabilidades mínimas

- **Contenido:** productos, guías, temporadas y copy.
- **Comercial:** validez de ofertas y criterio de recomendación.
- **Operación:** cajas, tiempos, métodos de entrega y estados.
- **Marca:** coherencia visual y verbal.
- **Tecnología:** funcionamiento, seguridad, rendimiento y datos.

Una persona puede cubrir varios roles al inicio, pero cada actualización debe tener un responsable identificable.

### Ritmo recomendado

- cajas: actualizar cuando cambie cualquier fecha o estado;
- oportunidades: revisar diariamente mientras estén publicadas;
- precios: mostrar fecha de verificación;
- calendario: revisión mensual y antes de cada evento;
- guías: revisión al menos anual o cuando cambien condiciones importantes;
- enlaces: verificación periódica;
- métricas: revisión mensual.

### Regla de publicación

Una recomendación debe responder tres preguntas:

1. ¿Qué es?
2. ¿Para quién es relevante?
3. ¿Por qué vale la pena considerarla ahora?

Si no existe una respuesta clara, el producto no necesita publicarse.

---

## 18. Confianza, políticas y transparencia

Antes de lanzar, el sitio debe aclarar:

- cómo funciona la cotización;
- qué incluye y qué no incluye el precio;
- vigencia de una cotización;
- medios y condiciones de pago;
- tiempos estimados, sin tratarlos como garantías cuando no lo sean;
- cambios, cancelaciones y devoluciones;
- productos restringidos o no admitidos;
- garantías y responsabilidades por tienda;
- puntos de entrega y costo de envíos nacionales;
- privacidad y uso de datos personales;
- canal oficial de atención.

Los textos legales y políticas deben ser revisados conforme al funcionamiento real del negocio. El diseño nunca debe ocultar restricciones importantes.

---

## 19. Criterios de aceptación del MVP

El MVP se considerará listo cuando:

- la propuesta de valor pueda entenderse en menos de diez segundos;
- el formulario pueda completarse correctamente desde móvil y escritorio;
- el equipo reciba las solicitudes con todos los datos necesarios;
- exista una confirmación clara después del envío;
- las fechas de la caja vigente sean editables y visibles;
- las oportunidades puedan actualizarse sin reconstruir el sitio;
- todos los CTA principales funcionen;
- las políticas y datos de contacto estén publicados;
- el sitio posea metadatos, sitemap y configuración básica de indexación;
- las imágenes estén optimizadas;
- no existan errores críticos de accesibilidad o navegación;
- los eventos principales de analítica estén registrados;
- se hayan probado los recorridos críticos en dispositivos móviles reales.

---

## 20. Backlog inicial

### Prioridad alta

- [ ] Confirmar promesa principal y CTA.
- [ ] Definir tiendas y categorías del lanzamiento.
- [ ] Definir campos y proceso interno de cotización.
- [ ] Documentar políticas de compra, entrega y devolución.
- [ ] Reunir paleta, tipografías, fotografías y recursos de marca.
- [ ] Crear wireframe móvil de la página principal.
- [ ] Diseñar el sistema base de componentes.
- [ ] Implementar formulario y notificaciones.
- [ ] Publicar la caja vigente.
- [ ] Configurar analítica y pruebas.

### Prioridad media

- [ ] Crear páginas de tienda.
- [ ] Publicar las primeras oportunidades.
- [ ] Construir el calendario anual.
- [ ] Redactar las primeras cinco guías.
- [ ] Añadir preguntas frecuentes.
- [ ] Preparar SEO técnico y datos estructurados.
- [ ] Crear un proceso editorial semanal.

### Prioridad futura

- [ ] Evaluar feeds y APIs oficiales.
- [ ] Diseñar panel interno.
- [ ] Añadir cuentas de cliente.
- [ ] Añadir cotizaciones y pedidos.
- [ ] Implementar seguimiento.
- [ ] Evaluar pagos y checkout.
- [ ] Crear recomendaciones y alertas personalizadas.

---

## 21. Decisiones pendientes

Estas preguntas deben resolverse antes o durante la Fase 0:

1. ¿Cuál será el dominio oficial?
2. ¿Qué colores y variantes tipográficas forman el sistema definitivo?
3. ¿Cuáles serán las tiendas y categorías del lanzamiento?
4. ¿Qué canal recibirá las solicitudes: correo, WhatsApp, gestor de clientes o una combinación?
5. ¿Quién responderá cada solicitud y en cuánto tiempo?
6. ¿Qué datos necesita realmente el equipo para generar una cotización?
7. ¿Cómo se actualizarán las cajas y oportunidades?
8. ¿Qué políticas ya están aprobadas y cuáles deben redactarse?
9. ¿Qué puntos de entrega estarán vigentes al lanzamiento?
10. ¿Qué evidencia de confianza puede mostrarse: experiencia, procesos, testimonios o casos?
11. ¿Qué presupuesto y plazo existen para el MVP?
12. ¿Quién mantendrá el sitio después de publicarlo?

---

## 22. Registro de decisiones

| Fecha | Decisión | Motivo | Estado |
| --- | --- | --- | --- |
| 2026-09-15 | Construir primero una landing page y centro educativo, no un ecommerce. | Validar conversión antes de añadir transacciones complejas. | Aprobada |
| 2026-09-15 | Organizar la experiencia como Descubrimiento → Educación → Transacción. | Diferenciar a El Puente de servicios que solo reciben enlaces. | Aprobada |
| 2026-09-15 | Iniciar las tiendas con contenido seleccionado manualmente. | Reducir riesgo técnico y preservar el criterio editorial. | Aprobada |
| 2026-09-15 | Usar la solicitud de cotización como conversión principal. | Capturar intención sin inventario, cuentas ni checkout. | Aprobada |

---

## 23. Riesgos principales

| Riesgo | Impacto | Mitigación |
| --- | --- | --- |
| Intentar integrar demasiadas tiendas desde el inicio | Retrasos, mantenimiento y datos poco confiables | Curación manual en el MVP; automatizar solo fuentes justificadas |
| Convertir el sitio en un catálogo genérico | Pérdida de diferenciación | Exigir contexto y criterio en cada recomendación |
| Publicar precios u ofertas desactualizados | Pérdida de confianza | Fecha de verificación, vigencia y revisión editorial |
| Solicitudes incompletas | Mayor tiempo operativo | Formulario breve, validado y diseñado con el equipo comercial |
| Prometer ahorros o tiempos absolutos | Reclamos y expectativas incorrectas | Lenguaje transparente y políticas visibles |
| Depender demasiado de WhatsApp | Datos fragmentados y difícil medición | Registrar solicitudes primero y conectar el canal gradualmente |
| Crear contenido sin responsables | Sitio desactualizado | Calendario editorial y propietarios claros |
| Añadir checkout demasiado pronto | Complejidad financiera y operativa | Posponer hasta estabilizar cotizaciones y pedidos |

---

## 24. Definición resumida

> **El Puente Web será una plataforma de descubrimiento, educación y acceso al mercado estadounidense para clientes en Guatemala.**
>
> Su primera versión no buscará vender miles de productos directamente. Buscará ayudar a las personas a descubrir qué comprar, entender cuándo y por qué conviene hacerlo, y convertir ese interés en una solicitud de cotización gestionada por El Puente.

Este principio debe guiar todas las decisiones futuras del proyecto.

