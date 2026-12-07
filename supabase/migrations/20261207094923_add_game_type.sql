alter table public.games add column game_type text
  check (game_type in ('acao', 'aventura', 'estrategia', 'plataforma', 'quebra-cabeca', 'rpg', 'simulacao'));

update public.games as game set game_type = seed.game_type
from (values
  ('a-short-hike', 'aventura'),
  ('bastion', 'acao'),
  ('celeste', 'plataforma'),
  ('disco-elysium', 'rpg'),
  ('gris', 'plataforma'),
  ('hades', 'acao'),
  ('hollow-knight', 'plataforma'),
  ('into-the-breach', 'estrategia'),
  ('outer-wilds', 'aventura'),
  ('portal-2', 'quebra-cabeca'),
  ('return-of-the-obra-dinn', 'quebra-cabeca'),
  ('stardew-valley', 'simulacao'),
  ('the-witness', 'quebra-cabeca'),
  ('tunic', 'aventura'),
  ('undertale', 'rpg')
) as seed(id, game_type)
where game.id = seed.id;
