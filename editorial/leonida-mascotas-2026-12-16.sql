-- Aplicar manualmente tras la revisión. No altera fechas de publicación ni URL.
do $edit$
begin
  update public.articles set kind = 'guide'
  where slug = 'interacciones-con-perros-y-gatos-en-gta-vi-como-acariciarlos-y-alimentarlos-e19ba9acb3a4' and status = 'published' and kind = 'news'
    and md5(body) = '08256e03ad7119c4f7803a514c5c05cf';
  if not found then raise exception 'Revisar la versión de la guía de mascotas'; end if;

  update public.articles set
    title = 'Mapa de Leonida en GTA VI: seis regiones para explorar',
    summary = 'Desde el aeropuerto de Vice City hasta Mount Kalaga, elige una zona y abre su punto de referencia en el mapa.',
    body = $es$## Costa y ciudad

Vice City. Usa el aeropuerto internacional como referencia para orientarte al entrar en la ciudad. Si buscas el puerto, selecciona Port Vice City en el mapa.

Leonida Keys. Sigue la cadena de islas y fíjate en los puentes antes de elegir un desvío. Dos puntos cercanos en línea recta pueden quedar en islas distintas.

## Humedales y costa oeste

Grassrivers. En esta zona pantanosa conviene localizar los accesos por carretera antes de marcar un destino al otro lado del agua.

Port Gellhorn. Empieza por la estación de tren para situarte en la localidad costera. Usa el marcador de la estación como referencia para explorar los alrededores.

## Interior y montaña

Ambrosia. La localidad industrial cuenta con un circuito. Busca Ambrosia Raceway Park para distinguirlo de la estación de Ambrosia.

Mount Kalaga. Abre el marcador del parque nacional y amplía el mapa para seguir las curvas de las carreteras de montaña antes de salir.$es$,
    title_en = 'GTA VI Leonida map: six regions to explore',
    summary_en = 'From Vice City International Airport to Mount Kalaga, choose a region and open its landmark on the map.',
    body_en = $en$## Coast and city

Vice City. Use the international airport to get your bearings. For the docks, look for Port Vice City on the map.

Leonida Keys. Check the bridges before taking a detour. Nearby markers may sit on different islands.

## Wetlands and west coast

Grassrivers. Look for road access before picking a destination across the wetlands.

Port Gellhorn. Start at the train station to get your bearings in this coastal town.

## Inland and mountains

Ambrosia. Search for Ambrosia Raceway Park to find the track rather than the train station in this industrial town.

Mount Kalaga. Open the national park marker and zoom in to trace the winding mountain roads before setting off.$en$
  where slug = 'gta-vi-guia-leonida' and status = 'published' and kind = 'guide'
    and md5(title) = '5632258c42b3f05bee68af45f163daec'
    and md5(summary) = '7a2c0e9826a9eca0ed39e89c02271dcc'
    and md5(body) = 'f329bb3bc19e24672081548ad22a68bd'
    and md5(title_en) = 'e8f9f6de3cea760c5c553c411a0d65a8'
    and md5(summary_en) = 'eb1170a93772d7d2633faafd4317a758'
    and md5(body_en) = '43145ed1798917dafe0fe8ebf3611948';
  if not found then raise exception 'Revisar la versión de Leonida'; end if;
end $edit$;
