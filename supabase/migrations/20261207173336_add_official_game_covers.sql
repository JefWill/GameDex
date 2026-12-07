update public.games
set image_path = '/images/' || id || '.jpg'
where id in (
  'a-short-hike', 'bastion', 'celeste', 'disco-elysium', 'gris',
  'hades', 'hollow-knight', 'into-the-breach', 'outer-wilds', 'portal-2',
  'return-of-the-obra-dinn', 'stardew-valley', 'the-witness', 'tunic', 'undertale'
);
