import type { Game } from "../features/games/types";

// THE WAY THAT 1 GAME DATA SHOULD BE WHEN IT IS HELD BY TANSTACK QUERY
// Stripped unnecessary information from the return

export const games: Game[] = [
	{
		"id": 3498,
		"slug": "grand-theft-auto-v",
		"name": "Grand Theft Auto V",
		"released": "2013-09-17",
		"background_image": "https://media.rawg.io/media/games/20a/20aa03a10cda45239fe22d035c0ebe64.jpg",
		"rating": 4.46,
		"ratings": [
			{
				"id": 5,
				"title": "exceptional",
				"count": 4468,
				"percent": 58.82
			},
			{
				"id": 4,
				"title": "recommended",
				"count": 2498,
				"percent": 32.89
			},
			{
				"id": 3,
				"title": "meh",
				"count": 477,
				"percent": 6.28
			},
			{
				"id": 1,
				"title": "skip",
				"count": 153,
				"percent": 2.01
			}
		],
		"ratings_count": 7459,
		"metacritic": 92,
		"platforms": [
			{
				"platform": {
					"id": 187,
					"name": "PlayStation 5",
					"slug": "playstation5",
					"image_background": "https://media.rawg.io/media/games/e11/e11325e2f89151d31f612e38dee3b6a0.jpg"
				},
				"released_at": "2013-09-17",
				"requirements_en": null,
			},
			{
				"platform": {
					"id": 186,
					"name": "Xbox Series S/X",
					"slug": "xbox-series-x",
					"image_background": "https://media.rawg.io/media/games/5eb/5eb49eb2fa0738fdb5bacea557b1bc57.jpg"
				},
				"released_at": "2013-09-17",
				"requirements_en": null,
			},
			{
				"platform": {
					"id": 16,
					"name": "PlayStation 3",
					"slug": "playstation3",
					"image_background": "https://media.rawg.io/media/games/f46/f466571d536f2e3ea9e815ad17177501.jpg"
				},
				"released_at": "2013-09-17",
				"requirements_en": null,
			},
			{
				"platform": {
					"id": 4,
					"name": "PC",
					"slug": "pc",
					"image_background": "https://media.rawg.io/media/games/20a/20aa03a10cda45239fe22d035c0ebe64.jpg"
				},
				"released_at": "2013-09-17",
				"requirements_en": {
					"minimum": "Minimum:OS: Windows 10 64 Bit, Windows 8.1 64 Bit, Windows 8 64 Bit, Windows 7 64 Bit Service Pack 1, Windows Vista 64 Bit Service Pack 2* (*NVIDIA video card recommended if running Vista OS)Processor: Intel Core 2 Quad CPU Q6600 @ 2.40GHz (4 CPUs) / AMD Phenom 9850 Quad-Core Processor (4 CPUs) @ 2.5GHzMemory: 4 GB RAMGraphics: NVIDIA 9800 GT 1GB / AMD HD 4870 1GB (DX 10, 10.1, 11)Storage: 72 GB available spaceSound Card: 100% DirectX 10 compatibleAdditional Notes: Over time downloadable content and programming changes will change the system requirements for this game.  Please refer to your hardware manufacturer and www.rockstargames.com/support for current compatibility information. Some system components such as mobile chipsets, integrated, and AGP graphics cards may be incompatible. Unlisted specifications may not be supported by publisher.     Other requirements:  Installation and online play requires log-in to Rockstar Games Social Club (13+) network; internet connection required for activation, online play, and periodic entitlement verification; software installations required including Rockstar Games Social Club platform, DirectX , Chromium, and Microsoft Visual C++ 2008 sp1 Redistributable Package, and authentication software that recognizes certain hardware attributes for entitlement, digital rights management, system, and other support purposes.     SINGLE USE SERIAL CODE REGISTRATION VIA INTERNET REQUIRED; REGISTRATION IS LIMITED TO ONE ROCKSTAR GAMES SOCIAL CLUB ACCOUNT (13+) PER SERIAL CODE; ONLY ONE PC LOG-IN ALLOWED PER SOCIAL CLUB ACCOUNT AT ANY TIME; SERIAL CODE(S) ARE NON-TRANSFERABLE ONCE USED; SOCIAL CLUB ACCOUNTS ARE NON-TRANSFERABLE.  Partner Requirements:  Please check the terms of service of this site before purchasing this software.",
					"recommended": "Recommended:OS: Windows 10 64 Bit, Windows 8.1 64 Bit, Windows 8 64 Bit, Windows 7 64 Bit Service Pack 1Processor: Intel Core i5 3470 @ 3.2GHz (4 CPUs) / AMD X8 FX-8350 @ 4GHz (8 CPUs)Memory: 8 GB RAMGraphics: NVIDIA GTX 660 2GB / AMD HD 7870 2GBStorage: 72 GB available spaceSound Card: 100% DirectX 10 compatibleAdditional Notes:"
				},
			},
			{
				"platform": {
					"id": 18,
					"name": "PlayStation 4",
					"slug": "playstation4",
					"image_background": "https://media.rawg.io/media/games/be0/be01c3d7d8795a45615da139322ca080.jpg"
				},
				"released_at": "2013-09-17",
				"requirements_en": null,
			},
			{
				"platform": {
					"id": 14,
					"name": "Xbox 360",
					"slug": "xbox360",
					"image_background": "https://media.rawg.io/media/games/5c0/5c0dd63002cb23f804aab327d40ef119.jpg"
				},
				"released_at": "2013-09-17",
				"requirements_en": null,
			},
			{
				"platform": {
					"id": 1,
					"name": "Xbox One",
					"slug": "xbox-one",
					"image_background": "https://media.rawg.io/media/games/7cf/7cfc9220b401b7a300e409e539c9afd5.jpg"
				},
				"released_at": "2013-09-17",
				"requirements_en": null,
			}
		],
		"genres": [
			{
				"id": 4,
				"name": "Action",
				"slug": "action",
				"image_background": "https://media.rawg.io/media/games/4a0/4a0a1316102366260e6f38fd2a9cfdce.jpg"
			}
		],
		"stores": [
			{
				"id": 290376,
				"store": {
					"id": 1,
					"name": "Steam",
					"slug": "steam",
					"domain": "store.steampowered.com",
					"image_background": "https://media.rawg.io/media/games/d82/d82990b9c67ba0d2d09d4e6fa88885a7.jpg"
				}
			},
			{
				"id": 290375,
				"store": {
					"id": 3,
					"name": "PlayStation Store",
					"slug": "playstation-store",
					"domain": "store.playstation.com",
					"image_background": "https://media.rawg.io/media/games/4a0/4a0a1316102366260e6f38fd2a9cfdce.jpg"
				}
			},
			{
				"id": 438095,
				"store": {
					"id": 11,
					"name": "Epic Games",
					"slug": "epic-games",
					"domain": "epicgames.com",
					"image_background": "https://media.rawg.io/media/games/9dd/9ddabb34840ea9227556670606cf8ea3.jpg"
				}
			},
			{
				"id": 290377,
				"store": {
					"id": 7,
					"name": "Xbox 360 Store",
					"slug": "xbox360",
					"domain": "marketplace.xbox.com",
					"image_background": "https://media.rawg.io/media/games/20a/20aa03a10cda45239fe22d035c0ebe64.jpg"
				}
			},
			{
				"id": 290378,
				"store": {
					"id": 2,
					"name": "Xbox Store",
					"slug": "xbox-store",
					"domain": "microsoft.com",
					"image_background": "https://media.rawg.io/media/games/20a/20aa03a10cda45239fe22d035c0ebe64.jpg"
				}
			}
		],
		"tags": [
			{
				"id": 31,
				"name": "Singleplayer",
				"slug": "singleplayer",
				"image_background": "https://media.rawg.io/media/games/7fa/7fa0b586293c5861ee32490e953a4996.jpg"
			},
			{
				"id": 40847,
				"name": "Steam Achievements",
				"slug": "steam-achievements",
				"image_background": "https://media.rawg.io/media/games/120/1201a40e4364557b124392ee50317b99.jpg"
			},
			{
				"id": 7,
				"name": "Multiplayer",
				"slug": "multiplayer",
				"image_background": "https://media.rawg.io/media/games/b7b/b7b8381707152afc7d91f5d95de70e39.jpg"
			},
			{
				"id": 40836,
				"name": "Full controller support",
				"slug": "full-controller-support",
				"image_background": "https://media.rawg.io/media/games/d82/d82990b9c67ba0d2d09d4e6fa88885a7.jpg"
			},
			{
				"id": 13,
				"name": "Atmospheric",
				"slug": "atmospheric",
				"image_background": "https://media.rawg.io/media/games/120/1201a40e4364557b124392ee50317b99.jpg"
			},
			{
				"id": 42,
				"name": "Great Soundtrack",
				"slug": "great-soundtrack",
				"image_background": "https://media.rawg.io/media/games/120/1201a40e4364557b124392ee50317b99.jpg"
			},
			{
				"id": 24,
				"name": "RPG",
				"slug": "rpg",
				"image_background": "https://media.rawg.io/media/games/00d/00d374f12a3ab5f96c500a2cfa901e15.jpg"
			},
			{
				"id": 18,
				"name": "Co-op",
				"slug": "co-op",
				"image_background": "https://media.rawg.io/media/games/73e/73eecb8909e0c39fb246f457b5d6cbbe.jpg"
			},
			{
				"id": 36,
				"name": "Open World",
				"slug": "open-world",
				"image_background": "https://media.rawg.io/media/games/e6d/e6de699bd788497f4b52e2f41f9698f2.jpg"
			},
			{
				"id": 411,
				"name": "cooperative",
				"slug": "cooperative",
				"image_background": "https://media.rawg.io/media/games/c6b/c6bfece1daf8d06bc0a60632ac78e5bf.jpg"
			},
			{
				"id": 8,
				"name": "First-Person",
				"slug": "first-person",
				"image_background": "https://media.rawg.io/media/games/7a2/7a2500ee8b2c0e1ff268bb4479463dea.jpg"
			},
			{
				"id": 149,
				"name": "Third Person",
				"slug": "third-person",
				"image_background": "https://media.rawg.io/media/games/995/9951d9d55323d08967640f7b9ab3e342.jpg"
			},
			{
				"id": 4,
				"name": "Funny",
				"slug": "funny",
				"image_background": "https://media.rawg.io/media/games/6c5/6c55e22185876626881b76c11922b073.jpg"
			},
			{
				"id": 37,
				"name": "Sandbox",
				"slug": "sandbox",
				"image_background": "https://media.rawg.io/media/games/713/713269608dc8f2f40f5a670a14b2de94.jpg"
			},
			{
				"id": 123,
				"name": "Comedy",
				"slug": "comedy",
				"image_background": "https://media.rawg.io/media/games/20a/20aa03a10cda45239fe22d035c0ebe64.jpg"
			},
			{
				"id": 150,
				"name": "Third-Person Shooter",
				"slug": "third-person-shooter",
				"image_background": "https://media.rawg.io/media/games/f87/f87457e8347484033cb34cde6101d08d.jpg"
			},
			{
				"id": 62,
				"name": "Moddable",
				"slug": "moddable",
				"image_background": "https://media.rawg.io/media/games/b8c/b8c243eaa0fbac8115e0cdccac3f91dc.jpg"
			},
			{
				"id": 144,
				"name": "Crime",
				"slug": "crime",
				"image_background": "https://media.rawg.io/media/games/960/960b601d9541cec776c5fa42a00bf6c4.jpg"
			},
			{
				"id": 62349,
				"name": "vr mod",
				"slug": "vr-mod",
				"image_background": "https://media.rawg.io/media/screenshots/1bb/1bb3f78f0fe43b5d5ca2f3da5b638840.jpg"
			}
		],
	}
]
