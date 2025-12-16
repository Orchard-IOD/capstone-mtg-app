<!-- Raw un edited thus far ... just notes -->
This app explores using the Scryfall MTG API
Scryfall (SF) provides a REST-like API for ingesting MTG card data programmatically. The API exposes information available on the regular site in easy-to-consume formats.
The use of Scryfall data and images are provided as part of the
Wizards of the Coast Fan Content Policy

- A user can save individual cards in savedCards for general quick access.
- Collections are more structured:
      Commander,
      Standard,
      Modern,
      Limited,
      DeckList,
      SetCollection,
      GeneralCollection,
      Binder,
      Sub-collections allow decks to have sideboards or subfolders.

User Model - save cards and collections forthe user
SavedCard Model - Represents individual Magic cards saved by a user. Save cards into `SavedCard` collection. This must happen before adding cards to collections.
Collection Model - Various formats and storing techniques for cards



=================================================
🔹🔹🔹🔹🔹 BACKEND POSTMAN TESTS  🔹🔹🔹🔹🔹
=================================================
BASE ROUTE: http://localhost:8080
=================================================


=================================================
🔹🔹🔹 AUTH - register and login user  🔹🔹🔹🔹
=================================================
ROUTE http://localhost:8080/api/auth
=================================================

🔹REGISTER USER🔹- working ✓
=================================================
🔹ROUTE POST /register 
🔹BODY
    {
    "userName": "orchard",
    "email": "orchard@example.com",
    "password": "hpw123"
    }

POSTMAN ENV VARIABLE - Post-res script - saves id
- const res = pm.response.json();
- pm.environment.set("userId", res._id);

🔹PAYLOAD 
- _id: "693e0c5af32668d2c6766582"
- userName, email,password(hashed),
  savedCards[],collections[],timestamps

-------------------------------------------------

🔹LOGIN USER🔹- working ✓
=================================================
🔹ROUTE POST /login 
🔹BODY
{
"email": "orchard@example.com",
"password": "hpw123"
}
🔹PAYLOAD 
- token: "eyJhbGciO...."
- userId: "693e0c5af32668d2c6766582"
=================================================


=================================================
🔹🔹🔹🔹🔹🔹 SAVEDCARD 🔹🔹🔹🔹🔹🔹🔹🔹🔹
    - search/save/retreive/show card   
=================================================
ROUTE /api/cards
=================================================

🔹🔹🔹SEARCH CARD🔹🔹🔹 - working ✓
=================================================
🔹ROUTEGET /search?q=black+lotus  - working ✓
🔹PAYLOAD - [{...},{...}]
-------------------------------------------------
🔹ROUTE GET /bd8fa327-dd41-4737-8f19-2cf5eb1f7cdd 
    use SF card id as param - working ✓
🔹PAYLOAD - { ...Black Lotus }
-------------------------------------------------

🔹🔹🔹CARDS TO SAVE 🔹🔹🔹 
=================================================
CARDS - SFid
🔹Cards to test STANDARD validation
LEGAL
- Llanowar Elves: 6a0b230b-d391-4998-a3f7-7b158a0ec2cd L
- Absolving Lammasu: bd6e71a1-713e-4eca-bd65-9f0638c16794 L
NOT LEGAL
- Alabaster Dragon: 3a2fcc23-ac09-4ada-b194-424739c9c734 NL
- Azure Drake: 6653bce7-b0fc-49e3-8f45-f0bfcade8870 NL
- Kaalia: e71c8c39-3fbb-4a42-9cf6-b3224f5a56fc NL
- Time Walk: 70901356-3266-4bd9-aacc-f06c27271de5 NL
- Battle Cry Goblin: 9766a427-2bb3-4028-a502-d1194cdc93aa NL
- Abandon Hope: 942cf220-472c-48f6-8f60-993939ea5ab8 NL
- Deathgazer: 76502ffc-a26b-4207-a565-044898875f43 NL
- Black Lotus: bd8fa327-dd41-4737-8f19-2cf5eb1f7cdd NL


🔹Cards to test MODERN validation
LEGAL NOT LEGAL
- Deathgazer: 76502ffc-a26b-4207-a565-044898875f43 L
- Llanowar Elves: 6a0b230b-d391-4998-a3f7-7b158a0ec2cd L
- Azure Drake: 6653bce7-b0fc-49e3-8f45-f0bfcade8870 L
- Absolving Lammasu: bd6e71a1-713e-4eca-bd65-9f0638c16794 L
- Kaalia: e71c8c39-3fbb-4a42-9cf6-b3224f5a56fc L
NOT LEGAL
- Black Lotus: bd8fa327-dd41-4737-8f19-2cf5eb1f7cdd NL
- Alabaster Dragon: 3a2fcc23-ac09-4ada-b194-424739c9c734 NL
- Time Walk: 70901356-3266-4bd9-aacc-f06c27271de5 NL
- Battle Cry Goblin: 9766a427-2bb3-4028-a502-d1194cdc93aa NL
- Abandon Hope: 942cf220-472c-48f6-8f60-993939ea5ab8 NL


🔹Cards to test COMMANDER validation
LEGAL
- Kaalia: e71c8c39-3fbb-4a42-9cf6-b3224f5a56fc L
- Battle Cry Goblin: 9766a427-2bb3-4028-a502-d1194cdc93aa L
- Abandon Hope: 942cf220-472c-48f6-8f60-993939ea5ab8 L
- Llanowar Elves: 6a0b230b-d391-4998-a3f7-7b158a0ec2cd L
- Alabaster Dragon: 3a2fcc23-ac09-4ada-b194-424739c9c734 L
- Azure Drake: 6653bce7-b0fc-49e3-8f45-f0bfcade8870 L
- Absolving Lammasu: bd6e71a1-713e-4eca-bd65-9f0638c16794 L
- Deathgazer: 76502ffc-a26b-4207-a565-044898875f43 L
NOT LEGAL
- Time Walk: 70901356-3266-4bd9-aacc-f06c27271de5 NL
- Black Lotus: bd8fa327-dd41-4737-8f19-2cf5eb1f7cdd NL
    (actually Banned from Commander decks)
-------------------------------------------------

🔹🔹🔹SAVE CARD🔹🔹🔹 - working ✓
=================================================

🔹ROUTEPOST /api/cards/save - working ✓
🔹BODY
- use scryfallId not mongodb _id
{
  "userId": "{{userId}}",
  "scryfallId": "6a0b230b-d391-4998-a3f7-7b158a0ec2cd",
}

🔹PAYLOAD
{"userId":{{ userId }},"scryfallId":"6a0b230b-d391-4998-a3f7-7b158a0ec2cd","name":"Llanowar Elves","manaCost":"{G}","cmc":1,"typeLine":"Creature — Elf Druid","setId":"...","set":"fdn","setName":"Foundations",... "quantity":2, ..."_id":"693cabb1d6d94c5642ceeaaa","createdAt":"2025-12-12T23:56:33.164Z","__v":0}
-------------------------------------------------
TEST - duplicate save
  no duplicate saved
-------------------------------------------------


🔹🔹🔹SHOW SAVED CARDS🔹🔹🔹 - working ✓
=================================================
- use mdb user _id
🔹ROUTE GET /api/cards//saved/{{userId}} - working ✓
🔹PAYLOAD [{...}, ...]
-------------------------------------------------

🔹🔹🔹DELETE SAVED CARD🔹🔹🔹 
=================================================
🔹ROUTE DELETE /api/cards/delete - working ✓
- use scryfallId not mongodb _id
🔹BODY
{
  "userId": {{userId}},
  "scryfallId": "9766a427-2bb3-4028-a502-d1194cdc93aa"
}
🔹PAYLOAD
{"message":"Card deleted successfully","card":{ ... "scryfallId":"9766a427-2bb3-4028-a502-d1194cdc93aa","name":"Battle Cry Goblin", ...}}
-------------------------------------------------



=================================================
🔹🔹 COLLECTION - create a card collection 🔹🔹
=================================================
Colection types:
      - Binder,
      - Commander,
      - DeckList,
      - GeneralCollection,
      - Limited,
      - Modern,
      - SetCollection,
      - Standard",
    refer to collection validators below
=================================================
🔹ROUTE /api/collections
=================================================


🔹🔹🔹CREATE COLLECTION🔹🔹🔹 
=================================================
🔹ROUTE /api/collections🔹 
=================================================
🔹CREATE EMPTY COLLECTION🔹
=================================================
🔹ROUTE POST /api/collections/create🔹 - working ✓
- use mongodb id for user 
- initial collection creation without 
    - cards
    - validations

🔹BODY
- create collection for all types
{
  "userId": "{{userId}}",
  "name": "FIrst Standard Deck",
  "type": "Standard"
}

🔹PAYLOAD
{
    "collection": {
        "name": "FIrst Standard Deck",
        "type": "Standard",
        "userId": "693e0c5af32668d2c6766582",
        "cards": [],
        "subCollections": [],
        "_id": "693e2fa6d1c81df56e87fb2c",
        "createdAt": "2025-12-14T02:52:58.472Z",
        "__v": 0
    }
}
-------------------------------------------------
Create Standard, Modern, Limited, 
DeckList, SetCollection, GeneralCollection, Binder
                                          working ✓

Pauper:
{"error":"Failed to create collection"}
-------------------------------------------------

🔹ADD CARDS TO COLLECTION🔹
=================================================
🔹ROUTE POST /api/collections/addCard 
🔹BODY
- use mongoDB ids 
- use collection mdb ids 
{
  "collectionId": "693e2fa6d1c81df56e87fb2c",
  "cardId": "693e14cbe1015930843a06ec",  //Legal
  "quantity": 2
}
🔹PAYLOAD
_id: ObjectId('693e2fa6d1c81df56e87fb2c') // collection _id
name: "FIrst Standard Deck"
type: "Standard"
userId: ObjectId('693e0c5af32668d2c6766582') // user _id
cards: Array (1)
  0: Object
    card: ObjectId('693e14cbe1015930843a06ec') //card _id
    quantity: 2
    _id: ObjectId('693e2fdbd1c81df56e87fb31') // subDoc _id
subCollections: Array (empty)
createdAt: 2025-12-14T03:31:50.085+00:00
__v: 1

// there is a sub document _id per card/subColl
-------------------------------------------------



🔹CREATE COLLECTION WITH CARDS🔹
=================================================






🔹🔹🔹ADD CARD TO COLLECTION🔹🔹🔹 - working ✓
=================================================
🔹ROUTE POST /api/collections/addCard 
🔹BODY
- use mongoDB ids 
- use collection mdb ids 
{
  "collectionId": "693cdcfff308f3387cd15161",
  "cardId": "693cabb1d6d94c5642ceeaaa",
  "quantity": 2
}
🔹PAYLOAD
{"message":"Error adding card","error":{}}
although the collection quantity went to 4 ?????
-------------------------------------------------

🔹ROUTE POST /api/collections/addCard 
🔹BODY
{
  "collectionId": "693cdcfff308f3387cd15161",
  "cardId": "693cb3e7d6d94c5642ceeac0",
  "quantity": 5
}
🔹PAYLOAD - with warnings 
{"message":"Card added","collection":{"_id":"693cdcfff308f3387cd15161","name":"Standard Deck","type":"Standard","userId":"693c88e967e075e4f8d8df22","cards":[{"card":"693cabb1d6d94c5642ceeaaa","quantity":4,"_id":"693cdcfff308f3387cd15162"},{"card":"693cb3e7d6d94c5642ceeac0","quantity":4,"_id":"693ce804e1e56c7a131ecc57"}],"subCollections":[],"createdAt":"2025-12-13T03:26:55.210Z","__v":1},"warnings":[{"quantity":5,"max":4,"message":"Quantity exceeds max allowed for Standard"},{"code":"MAX_COPIES_EXCEEDED","cardId":"693cb3e7d6d94c5642ceeac0","allowed":4,"actual":5,"collectionType":"Standard","message":"Quantity exceeds max allowed for Standard. Trimmed to 4."}]}
-------------------------------------------------



🔹Commander Collection
=================================================
POST /api/collections/create
🔹BODY
{
  "userId": "693c88e967e075e4f8d8df22",
  "name": "Commander Deck",
  "type": "Commander",
  "cards": []
}
🔹PAYLOAD
{"collection":{"name":"Commander Deck","type":"Commander","userId":"693c88e967e075e4f8d8df22","cards":[],"subCollections":[],"_id":"693ce955e1e56c7a131ecc59","createdAt":"2025-12-13T04:19:33.527Z","__v":0}}
-------------------------------------------------

🔹Add more than one card
-------------------------------------------------
POST /api/collections/addCard 
🔹BODY
{
  "collectionId": "693cdcfff308f3387cd15161",
  "cardId": "693cabb1d6d94c5642ceeaaa",
  "quantity": 2
}
🔹PAYLOAD
{"message":"Card added","collection":{"_id":"693ce955e1e56c7a131ecc59","name":"Commander Deck","type":"Commander","userId":"693c88e967e075e4f8d8df22","cards":[{"card":"693cabb1d6d94c5642ceeaaa","quantity":1,"_id":"693cebbbe1e56c7a131ecc5e"}],"subCollections":[],"createdAt":"2025-12-13T04:19:33.527Z","__v":1},"warnings":[{"quantity":2,"max":1,"message":"Quantity exceeds max allowed for Commander"},{"code":"MAX_COPIES_EXCEEDED","cardId":"693cabb1d6d94c5642ceeaaa","allowed":1,"actual":2,"collectionType":"Commander","message":"Quantity exceeds max allowed for Commander. Trimmed to 1."}]}


- 1. add banned card ??????????
{
  "collectionId": "693c328792dff19e3d9dea60",
  "cardId": "693c2b6653c30e9d166b20c2"
}
🔹PAYLOAD
cards: Array (1)
0: 693c2b6653c30e9d166b20c2
-------------------------------------------------
- 2. add multiple of a card 
{
  "collectionId": "693c328792dff19e3d9dea60",
  "cardId": "693c28ae53c30e9d166b20b4",
  "quantity": 2
}
🔹PAYLOAD - 
cards: Array (2)
1: Object
  card: 693c28ae53c30e9d166b20b4
  quantity: 1
  _id: 693c349592dff19e3d9dea66
-------------------------------------------------
- did not add a legendary ctr - to trigger val


Standard Collection
=================================================
- 1. 
{
  "collectionId": "693b500ed732263b7bb6daf3",
  "cardId": "693b5376d732263b7bb6daf6"
}
🔹PAYLOAD
cards: Array (1)
0: 693b5376d732263b7bb6daf6 - not in std set []
-------------------------------------------------
- 2. add multiple of a card - sent > 2 times
{
  "collectionId": "693b500ed732263b7bb6daf3",
  "cardId": "693b5b6dd732263b7bb6db00"
}
🔹PAYLOAD - only allowed one ????
cards: Array (2)
1: 693b5b6dd732263b7bb6db00
-------------------------------------------------


Modern Collection
=================================================
- 1. add card - Time Walk
{
  "collectionId": "693b5ea5d732263b7bb6db07",
  "cardId": "693b6389d732263b7bb6db14"
}
🔹PAYLOAD
{"_id":"693b5ea5d732263b7bb6db07","name":"My Modern Deck","type":"Modern","userId":"693b500ed732263b7bb6daf3","cards": ...
..."name":"Time Walk","manaCost":"{1}{U}","cmc":2,"typeLine":"Sorcery", ... }

- 2. add banned card - Mox Opal
{
  "collectionId": "693b5ea5d732263b7bb6db07",
  "cardId": "693b684262420178c32f7639"
}
🔹PAYLOAD
mox opal - banned card

-------------------------------------------------

🔹GET USER COLLECTIONS🔹- working ✓
=================================================
GET /api/collections/user/693b500ed732263b7bb6daf3
🔹PAYLOAD
[{ ... }, { ... } ...]
-------------------------------------------------

🔹GET ONE COLLECTION🔹
=================================================

-------------------------------------------------

🔹REMOVE CARD FROM COLLECTION🔹
=================================================
DELETE http://localhost:8080/api/collections/693929de8fea98228dacafc3/remove-card/6938b9b3a4d013364e6de120
🔹PAYLOAD
-------------------------------------------------


=================================================
🔹VALIDATE A COLLECTION🔹
=================================================
GET http://localhost:8080/api/collections/693b5db7d732263b7bb6db03/validate 
- Commander collection example - working ✓
🔹PAYLOAD
{"errors":["Card \"Time Walk\" is banned in Commander.","Card \"Black Lotus\" is banned in Commander.","Commander deck must have a legendary creature as commander.","Commander deck must contain exactly one legendary creature, found 0."],"warnings":[]}
-------------------------------------------------
GET GET http://localhost:8080/api/collections/693b5e60d732263b7bb6db05/validate 
- Standard collection example - working ✓
🔹PAYLOAD
{"errors":["Standard decks must contain at least 60 cards.","\"Black Lotus\" is not from a Standard legal set.","\"Battle Cry Goblin\" is not from a Standard legal set."],"warnings":[]}
-------------------------------------------------
GET GET http://localhost:8080/api/collections/693b5ea5d732263b7bb6db07/validate 
- Modern collection example - working ✓
🔹PAYLOAD
{"errors":["\"Mox Opal\" is banned in Modern.","Modern decks must contain at least 60 cards."],"warnings":[]}
-------------------------------------------------


🔹DELETE A COLLECTION🔹
=================================================



===================================================
COLLECTION VALIDATORS
===================================================
validators/
  collectionValidator.js
  index.js
  rules/
    shared/
      validateCardExists.js
      validateCardQuantity.js
      ValidateCardQuantityLimit.js
    commander/
      validateCommanderIsLegendary.js
      validateCommanderDeckSize.js
      validateCommanderSingleton.js
      validateCommanderColors.js
      validateCommanderBannedList.js
    standard/
      validateStandardDeckSize.js
      validateStandardMaxCopies.js
      validateStandardLegalSet.js
      validateStandardBannedList.js
    modern/
      validateModernDeckSize.js
      validateModernMaxCopies.js
      validateModernBannedList.js
    limited/
      validateLimitedDeckSize.js
    decklist/
      validateDeckListIsListOnly.js
    setcollection/
      validateSetCollectionCardOwnership.js
      validateSetCollectionSetMatch.js
    generalcollection/
      validateGeneralCollectionAnyCard.js
    binder/
      validateBinderAnyCard.js
=================================================

Quantity Rules Table (Backend Reference)
Collection Type	Max Copies	Notes
Commander	1	Singleton, enforced strictly
Standard	4	Standard MTG rule
Modern	4	Modern MTG rule
Limited	4 (sideboards excluded)	Sealed/draft normal rule
DeckList	4	Generic decklist builder
SetCollection	Unlimited	Used for full-set collecting
GeneralCollection	Unlimited	User’s personal card archive
Binder	Unlimited	Binder pages can store any #




===================================================
TODO's 
✅ Add update card quantity endpoint
✅ Add remove card from collection
✅ Add remove card from savedCards
✅ Add sub-collections (e.g., Sideboard, Maybeboard)
✅ Add JWT-protected routes
✅ Help build the frontend workflow in React
✅ Create Postman Collections JSON to import
✅ Build search + save UI using Scryfall

POTENTIAL TODO's ????
✅ Add Vintage Banned and Restricted Cards