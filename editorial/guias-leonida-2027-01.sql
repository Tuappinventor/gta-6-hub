-- Revisión manual en Supabase tras comprobar las versiones vigentes.
-- Solo se modifican las dos guías originales. Una segunda ejecución no cambia nada.
BEGIN;
DO $revision$
BEGIN
UPDATE public.articles SET verification_level='secondary',
 title='Cuatro paradas en Leonida para explorar GTA VI sin spoilers',
 summary='Busca el Ocean View Hotel, compara sus dos bares y termina en el faro de Catalan Key. Al final tienes los cuatro puntos en el mapa.',
 body=$es$Empieza en el Ocean View Hotel. Antes de acercarte, elige un detalle de la fachada que puedas reconocer desde otro ángulo. Te servirá para orientarte cuando cambies de altura.

Abre Ocean View Poolside Bar en el mapa y busca la piscina. Después selecciona Ocean View Rooftop Bar. Si los dos marcadores parecen casi superpuestos, fíjate en el nombre. Uno señala la zona de la piscina y el otro la azotea.

Para terminar, abre Catalan Key Lighthouse. Acércate por la costa y comprueba desde dónde empieza a distinguirse el faro. Si vuelves de noche, intenta encontrar el mismo encuadre para comparar la iluminación.

Las ubicaciones proceden del mapa comunitario Open GTA 6 Map. La ruta es una propuesta de exploración libre de VICE HUB.$es$,
 title_en='Four spoiler-free stops to explore Leonida in GTA VI',
 summary_en='Find the Ocean View Hotel, compare its two bars and finish at Catalan Key Lighthouse. All four map links are below.',
 body_en=$en$Start at the Ocean View Hotel. Pick a feature of the façade you can recognise from another angle as you change elevation.

Open Ocean View Poolside Bar and look for the pool. Then select Ocean View Rooftop Bar. If the pins look close together, check their names to tell the pool area from the rooftop.

Finish at Catalan Key Lighthouse. Approach along the coast and see where you first spot the lighthouse. Return at night and compare the lighting from the same spot.

VICE HUB put this route together using community locations from Open GTA 6 Map.$en$,
 source_url='https://gta6.fbritoferreira.com/?id=landmark-007', source_name='Open GTA 6 Map'
WHERE slug='gta-vi-guia-curiosidades' AND kind='guide' AND status='published'
 AND title='Curiosidades de GTA VI: Detalles Interesantes sobre Leonida'
 AND date_trunc('milliseconds', published_at)='2027-01-01T16:56:26.151Z' AND body LIKE '%Justice%';
IF NOT FOUND THEN RAISE EXCEPTION 'Revisar la versión de curiosidades'; END IF;

UPDATE public.articles SET verification_level='secondary',
 title='GTA VI en PS5, PS5 Pro y Xbox Series X|S. Resolución y FPS',
 summary='Las cuatro consolas apuntan a 30 FPS. La resolución de partida y la estabilidad al recorrer Vice City varían según el modelo.',
 body=$es$Estas cifras corresponden a las pruebas de lanzamiento de Digital Foundry recogidas por TechPowerUp el 18 de noviembre de 2026. Los parches posteriores pueden cambiar los resultados.

PS5 y Xbox Series X. Ambas parten de 1440p. En combates o desplazamientos rápidos pueden bajar de 30 FPS. Para comparar, utiliza el mismo trayecto con tráfico y evita sacar conclusiones de una escena estática.

PS5 Pro. También parte de 1440p y utiliza PSSR para reconstruir una imagen cercana a 4K. En las pruebas mantuvo los 30 FPS con mayor regularidad, aunque se observaron caídas durante explosiones.

Xbox Series S. Renderiza a 720p y reconstruye una imagen de unos 1080p. En las escenas más exigentes se observaron caídas en torno a 20 FPS.

Si tu televisor indica 4K, ese dato describe la señal que recibe. Para valorar el detalle que genera la consola, compara los contornos de las señales y las líneas finas de los edificios mientras conduces.$es$,
 title_en='GTA VI resolution and frame rates on PS5, PS5 Pro and Xbox Series X|S',
 summary_en='All four consoles target 30 FPS. Internal resolution and frame rate stability vary by model.',
 body_en=$en$These figures reflect Digital Foundry launch tests reported by TechPowerUp on 18 November 2026. Later patches may change the results.

PS5 and Xbox Series X render at 1440p. Combat and fast travel through busy streets can push frame rates below 30 FPS. Compare the same stretch of road in traffic.

PS5 Pro also renders at 1440p and uses PSSR to reconstruct a near-4K image. It held 30 FPS more consistently in testing, with dips during explosions.

Xbox Series S renders at 720p and reconstructs an image around 1080p. Demanding scenes could drop to around 20 FPS.

A TV showing a 4K signal tells you the output resolution. Look at street signs and fine lines on buildings while driving to compare detail in motion.$en$,
 source_name='TechPowerUp · Digital Foundry', source_url='https://www.techpowerup.com/355004/gta-6-reportedly-plays-best-on-ps5-pro-xbox-series-s-struggles?cp=3'
WHERE slug='gta-vi-guia-rendimiento' AND kind='guide' AND status='published'
 AND title='Rendimiento y plataformas confirmadas en GTA VI'
 AND date_trunc('milliseconds', published_at)='2027-01-02T01:42:18.185Z' AND body LIKE '%rendimiento excepcional%';
IF NOT FOUND THEN RAISE EXCEPTION 'Revisar la versión de rendimiento'; END IF;
END;
$revision$;
COMMIT;
