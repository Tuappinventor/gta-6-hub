-- Aplicación editorial manual. Conserva el slug, la portada y la fecha de publicación.
-- Si otra edición ha cambiado el texto, detenerse para revisión.
do $guide$
begin
  update public.articles set
    title = 'Personajes de GTA VI sin spoilers: Jason, Lucia y su círculo',
    summary = 'Quién es quién en Leonida, desde los amigos de Jason en los Cayos hasta los artistas de Only Raw Records en Vice City.',
    body = $es$Jason Duval y Lucia Caminos se ven envueltos en una conspiración que recorre Leonida tras un golpe que sale mal. Estas son las relaciones que conviene conocer antes de jugar.

Jason Duval. Tras pasar por el ejército, Jason se instaló en los Cayos de Leonida. Allí trabaja para traficantes locales y empieza a plantearse un cambio de vida.

Lucia Caminos. Su padre le enseñó a pelear desde pequeña. Acaba de salir de la penitenciaría de Leonida y quiere conseguir la vida que su madre soñaba cuando vivían en Liberty City.

Cal Hampton. Es amigo de Jason y también trabaja con Brian. Le encanta escuchar las comunicaciones de la Guardia Costera y sacar sus propias conclusiones.

Boobie Ike. Su negocio en Vice City abarca desde los inmuebles hasta un estudio de grabación. Su vínculo con la escena musical es el sello Only Raw Records, que comparte con Dre’Quan.

Dre’Quan Priest. Empezó contratando artistas para el club de Boobie y ahora busca hacerse un nombre como productor. Su gran apuesta es Real Dimez.

Real Dimez. Bae-Luxe y Roxy se conocen desde el instituto. Tras un éxito con el rapero DWNPLY, el dúo ha fichado por Only Raw Records.

Raul Bautista. Es un veterano de los atracos a bancos que busca gente dispuesta a asumir riesgos. Su gusto por las apuestas cada vez mayores pone a prueba a su equipo.

Fuentes consultadas
Rockstar Games · https://www.rockstargames.com/VI/only-in-leonida
Rockstar Games · https://www.rockstargames.com/VI$es$,
    source_url = 'https://www.rockstargames.com/VI/only-in-leonida',
    verification_notes = 'Perfiles oficiales de Rockstar Games · Only in Leonida',
    guide_updated_at = now()
  where slug = 'gta-vi-guia-personajes' and kind = 'guide' and status = 'published'
    and md5(body) = '3a5fb9e3b3f5aad2b432e73ae95f29cb'
    and md5(body_en) = '8d67fc663635814afd6d5cf357e6d42e';
  if not found then
    raise exception 'Revisar la versión actual de la guía antes de aplicar esta edición';
  end if;
  -- El trigger de cambios en español invalida la traducción previa.
  update public.articles set
    title_en = 'GTA VI characters without spoilers: Jason, Lucia and their circle',
    summary_en = 'Meet the people of Leonida, from Jason’s friends in the Keys to the artists signed to Only Raw Records in Vice City.',
    body_en = $en$A job gone wrong draws Jason Duval and Lucia Caminos into a conspiracy across Leonida. Here are the connections worth knowing before you play.

Jason Duval. After serving in the Army, Jason settled in the Leonida Keys. He works for local drug runners and is starting to think about a change.

Lucia Caminos. Her father taught her to fight as a child. Fresh out of Leonida Penitentiary, she wants the life her mother dreamed of when they lived in Liberty City.

Cal Hampton. Jason’s friend also works with Brian. He enjoys tuning in to Coast Guard communications and drawing his own conclusions.

Boobie Ike. His Vice City businesses range from real estate to a recording studio. He runs Only Raw Records with Dre’Quan.

Dre’Quan Priest. Once responsible for booking acts at Boobie’s club, he now wants to make his mark in music. His big bet is Real Dimez.

Real Dimez. Bae-Luxe and Roxy have been friends since high school. After a hit with local rapper DWNPLY, the duo signed to Only Raw Records.

Raul Bautista. An experienced bank robber, Raul recruits people willing to take risks. His taste for bigger bets puts his crew to the test.$en$
  where slug = 'gta-vi-guia-personajes' and kind = 'guide' and status = 'published';
end;
$guide$;
