begin;

insert into cms_private.approved_images (kind, image_key) values
  ('category', 'shoes'), ('category', 'beauty'), ('category', 'everyday'),
  ('recommendation', 'adidas-terrex'), ('recommendation', 'gisou-summer-fridays'),
  ('recommendation', 'frenshe-gisou'), ('recommendation', 'elf-prep-set'),
  ('recommendation', 'rare-beauty-elf'), ('recommendation', 'starface'),
  ('season', 'fall'), ('season', 'winter'), ('season', 'summer');

-- These previously approved evergreen entries contain no promotion dates or stock commitments.
insert into public.cms_entries (id, kind, slot, title, description, image_key, display_order, state) values
  ('shoes', 'category', null, 'Ropa y calzado', 'Buscá ese par que te pondrías con todo. Antes de elegir, revisá la guía de tallas de la marca.', 'shoes', 10, 'published'),
  ('beauty', 'category', null, 'Belleza y cuidado personal', 'Un ratito para tu rutina o un detalle para regalar. Elegí el tono y la presentación que querés. Al cotizar revisamos si se puede importar.', 'beauty', 20, 'published'),
  ('everyday', 'category', null, 'Accesorios de uso diario', 'Una botella para el camino o un bolso para el día entero. Fijate en la capacidad, el peso y las medidas.', 'everyday', 30, 'published'),
  ('adidas-terrex', 'recommendation', null, 'Adidas Terrex', '¿Ya estás pensando en tu próxima caminata? Agregá tu talla al preparar la consulta.', 'adidas-terrex', 10, 'published'),
  ('gisou-summer-fridays', 'recommendation', null, 'Gisou + Summer Fridays', 'Un detalle para dedicarle un ratito a tu pelo y tus labios.', 'gisou-summer-fridays', 20, 'published'),
  ('frenshe-gisou', 'recommendation', null, 'Frenshe + Gisou', 'Una idea de regalo para alguien que disfruta sus rituales de cuidado.', 'frenshe-gisou', 30, 'published'),
  ('elf-prep-set', 'recommendation', null, 'e.l.f. Prep Set', 'Una opción para preparar tu maquillaje antes de salir.', 'elf-prep-set', 40, 'published'),
  ('rare-beauty-elf', 'recommendation', null, 'Rare Beauty + e.l.f.', 'Para esos días en los que querés sumarle un toque de color a tu rutina.', 'rare-beauty-elf', 50, 'published'),
  ('starface', 'recommendation', null, 'Starface', 'Parches con forma de estrella para darle un toque divertido a tu rutina.', 'starface', 60, 'published'),
  ('fall', 'season', 'fall', 'Adelantate a las compras de fin de año.', 'Con el cambio de temporada, las tiendas renuevan sus colecciones y se preparan para las fiestas. Armá tu lista y anotá los precios habituales antes de las promos.', 'fall', 10, 'published'),
  ('winter', 'season', 'winter', 'Buscá abrigos al cierre del invierno.', 'Algunas tiendas liquidan abrigos y botas cuando cambia la colección. Si encontrás algo que te gusta, confirmá la talla y compará el costo de traerlo.', 'winter', 20, 'published'),
  ('summer', 'season', 'summer', 'Compará precios al final del verano.', 'Al renovar el inventario, algunas tiendas pueden bajar el precio de ropa liviana y trajes de baño. Revisá si queda tu talla y si el total te conviene.', 'summer', 30, 'published');

insert into public.cms_published (id, kind, slot, title, description, image_key, display_order, verified_on, expires_on, revision)
select id, kind, slot, title, description, image_key, display_order, verified_on, expires_on, revision
from public.cms_entries where state = 'published';

commit;
