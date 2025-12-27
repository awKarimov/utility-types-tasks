// Exclude

//===== 1-masala =====//

type FoodUnion = "plov" | "shashlik" | "lagmon" | "samsa";

type NoLagmon = Exclude<FoodUnion, "lagmon">;

//===== 2-masala =====//

type CostumeUnion = "mask" | "cape" | "belt" | "boots";

type NoCape = Exclude<CostumeUnion, "cape">;

//===== 3-masala =====//

type FlowerUnion = "rose" | "tulip" | "sunflower" | "daisy";

type NoSunflower = Exclude<FlowerUnion, "sunflower">;

//===== 4-masala =====//

type TravelUnion = "paris" | "tokyo" | "newYork" | "london";

type NoNewYork = Exclude<TravelUnion, "newYork">;

//===== 5-masala =====//

type BookUnion = "novel" | "poetry" | "biography" | "history";

type NoHistory = Exclude<BookUnion, "history">;

//===== 6-masala =====//

type GearUnion = "ball" | "racket" | "shoes" | "gloves";

type NoGloves = Exclude<GearUnion, "gloves">;

//===== 7-masala =====//

type ColorUnion = "red" | "blue" | "green" | "yellow";

type NoYellow = Exclude<ColorUnion, "yellow">;

//===== 8-masala =====//

type InstrumentUnion = "guitar" | "piano" | "violin" | "drum";

type NoDrum = Exclude<InstrumentUnion, "drum">;

//===== 9-masala =====//

type MovieUnion = "comedy" | "drama" | "action" | "sciFi";

type NoSciFi = Exclude<MovieUnion, "sciFi">;

//===== 10-masala =====//

type PetUnion = "cat" | "dog" | "bird" | "fish";

type NoFish = Exclude<PetUnion, "fish">;
