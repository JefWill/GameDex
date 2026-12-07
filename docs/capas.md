# Capas do catálogo

As 15 capas foram fornecidas pelo autor para o GameDex em 07/12/2026. São JPEGs de 600 × 900 px da biblioteca da Steam, copiados para `public/images/` com o ID do jogo no nome. Os links `library_600x900_2x` responderam com HTTP `200` e `Content-Type: image/jpeg` a uma requisição `HEAD`. [Especificação da Steam](https://partner.steamgames.com/doc/store/assets/libraryassets).

| Jogo | Loja oficial | Arte vertical |
| --- | --- | --- |
| A Short Hike | [Página na Steam](https://store.steampowered.com/app/1055540/) | [Capa da biblioteca](https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1055540/library_600x900_2x.jpg) |
| Bastion | [Página na Steam](https://store.steampowered.com/app/107100/) | [Capa da biblioteca](https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/107100/library_600x900_2x.jpg) |
| Celeste | [Página na Steam](https://store.steampowered.com/app/504230/) | [Capa da biblioteca](https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/504230/library_600x900_2x.jpg) |
| Disco Elysium | [Página na Steam](https://store.steampowered.com/app/632470/) | [Capa da biblioteca](https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/632470/library_600x900_2x.jpg) |
| Gris | [Página na Steam](https://store.steampowered.com/app/683320/) | [Capa da biblioteca](https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/683320/library_600x900_2x.jpg) |
| Hades | [Página na Steam](https://store.steampowered.com/app/1145360/) | [Capa da biblioteca](https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1145360/library_600x900_2x.jpg) |
| Hollow Knight | [Página na Steam](https://store.steampowered.com/app/367520/) | [Capa da biblioteca](https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/367520/library_600x900_2x.jpg) |
| Into the Breach | [Página na Steam](https://store.steampowered.com/app/590380/) | [Capa da biblioteca](https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/590380/library_600x900_2x.jpg) |
| Outer Wilds | [Página na Steam](https://store.steampowered.com/app/753640/) | [Capa da biblioteca](https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/753640/library_600x900_2x.jpg) |
| Portal 2 | [Página na Steam](https://store.steampowered.com/app/620/) | [Capa da biblioteca](https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/620/library_600x900_2x.jpg) |
| Return of the Obra Dinn | [Página na Steam](https://store.steampowered.com/app/653530/) | [Capa da biblioteca](https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/653530/library_600x900_2x.jpg) |
| Stardew Valley | [Página na Steam](https://store.steampowered.com/app/413150/) | [Capa da biblioteca](https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/413150/library_600x900_2x.jpg) |
| The Witness | [Página na Steam](https://store.steampowered.com/app/210970/) | [Capa da biblioteca](https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/210970/library_600x900_2x.jpg) |
| Tunic | [Página na Steam](https://store.steampowered.com/app/553420/) | [Capa da biblioteca](https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/553420/library_600x900_2x.jpg) |
| Undertale | [Página na Steam](https://store.steampowered.com/app/391540/) | [Capa da biblioteca](https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/391540/library_600x900_2x.jpg) |

### Fontes dos estúdios e editoras

- [A Short Hike](https://ashorthike.com/press/)
- [Celeste](https://www.celestegame.com/)
- [Gris](https://nomada.studio/gris-game/)
- [Hollow Knight](https://www.teamcherry.com.au/games)
- [Outer Wilds](https://www.mobiusdigitalgames.com/press.html)
- [Stardew Valley](https://www.stardewvalley.net/press/)
- [Tunic](https://finji.co/games/tunic/)

Os direitos sobre as capas pertencem aos respectivos desenvolvedores e editoras. A consulta de 07/12/2026 não encontrou permissão explícita para este uso. O autor decidiu integrar a arte oficial ao GameDex. O crédito aparece no rodapé do app.

A [migration de capas](../supabase/migrations/20261207173336_add_official_game_covers.sql) associa os arquivos ao catálogo. Os registros sem `image_path` usam `public/images/game-cover.png`.
