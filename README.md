<!-- Raw un edited thus far ... just notes -->
This app explores using the Scryfall MTG API
Scryfall (SF) provides a REST-like API for ingesting MTG card data programmatically. The API exposes information available on the regular site in easy-to-consume formats.
The use of Scryfall data and images are provided as part of the
Wizards of the Coast Fan Content Policy


User
├─ savedCards → [SavedCard]
└─ collections → [Collection]
├─ cards → [SavedCard]
└─ subCollections → [Collection]

- A user can save individual cards in savedCards for general quick access.
- Collections are more structured: decks, set collections, custom folders.
- Sub-collections allow decks to have sideboards or subfolders.

SavedCard Model - Represents individual Magic cards saved by a user.




=================================================
🔹🔹🔹🔹🔹 BACKEND POSTMAN TESTS  🔹🔹🔹🔹🔹
=================================================
BASE ROUTE: https://localhost:8080
=================================================


=================================================
🔹🔹🔹 AUTH - register and login user  🔹🔹🔹🔹
=================================================
ROUTE /api/auth
=================================================

🔹REGISTER USER🔹- working ✓
=================================================
POST /register 
BODY
    {
    "userName": "orchard",
    "email": "orchard@example.com",
    "password": "hpw123"
    }
PAYLOAD 
- _id: "693b500ed732263b7bb6daf3"
- userName, email,password(hashed),savedCards[],collections[],timestamps

🔹LOGIN USER🔹- working ✓
=================================================
POST /login 
BODY
{
"email": "orchard@example.com",
"password": "hpw123"
}
PAYLOAD 
- token: "eyJhbGciO...."
- userId: "693b500ed732263b7bb6daf3"
=================================================


=================================================
🔹🔹🔹🔹🔹🔹 SAVEDCARD 🔹🔹🔹🔹🔹🔹🔹🔹🔹
    - search/save/retreive/show card   
=================================================
ROUTE /api/cards
=================================================

🔹SEARCH CARD🔹- working ✓
=================================================
GET /search?q=black+lotus  - working ✓
PAYLOAD - [{...},{...}]
-------------------------------------------------
GET /bd8fa327-dd41-4737-8f19-2cf5eb1f7cdd 
    use SF card id as param - working ✓
PAYLOAD - { ...Black Lotus }
-------------------------------------------------

🔹SAVE CARD🔹- working ✓
=================================================
POST /api/cards/save - working ✓
BODY
{
    "userId": "693b500ed732263b7bb6daf3",
    "card": {
    "id": "bd8fa327-dd41...",
    "name": "Black Lotus",
    ...
}
PAYLOAD
- _id: "6937de8a06a6c1a52a4bbba4"
- userId: "693929de8fea98228dacafc3"
- scryfallId: "bd8fa327-dd41-4737-8f19-2cf5eb1f7cdd"
- name: "Black Lotus"
- rarity: "bonus"
- colors: []
- manaCost; "{0}"
- cmc: 0
- typeLine: "Artifact"
- setName: "Vintage Masters"
- imageUrl: "https://cards.scryfall.io/normal/front/b/d/bd8fa327-dd41-4737-8f19-2cf…"
- smallImageUrl: "https://cards.scryfall.io/small/front/b/d/bd8fa327-dd41-4737-8f19-2cf5…"
- purchaseUris : {
    tcgplayer: "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&u=htt…"
    cardmarket: "https://www.cardmarket.com/en/Magic/Products/Search?referrer=scryfall&…"
    cardhoarder: "https://www.cardhoarder.com/cards/53155?affiliate_id=scryfall&ref=card…"
}
- createdAt: "2025-12-09T08:32:10.103+00:0"
-------------------------------------------------

🔹Cards to test Commander validation
==================================
- _id: 693b566ed732263b7bb6daf9
- userId: 693b500ed732263b7bb6daf3
- scryfallId: "e71c8c39-3fbb-4a42-9cf6-b3224f5a56fc"
- name: "Kaalia of the Vast"
- typeLine : "Legendary Creature — Human Cleric"

- _id: 693b56cfd732263b7bb6dafc
- userId: 693b500ed732263b7bb6daf3
- scryfallId: "f3d62dbd-63db-4ac9-950f-9852627f23f2"
- name: "Time Spiral"
-------------------------------------------------

🔹Cards to test DELETE card from collection
========================================
- _id: ObjectId('693b5b6dd732263b7bb6db00')
- userId: ObjectId('693b500ed732263b7bb6daf3')
- scryfallId : "9766a427-2bb3-4028-a502-d1194cdc93aa"
- name : "Battle Cry Goblin"

- _id: 693b56cfd732263b7bb6dafc
- userId: 693b500ed732263b7bb6daf3
- scryfallId: "f3d62dbd-63db-4ac9-950f-9852627f23f2"
- name: "Time Spiral"
-------------------------------------------------

🔹SHOW SAVED cards🔹- working ✓✓
=================================================
GET /saved/693b500ed732263b7bb6daf3 
PAYLOAD [{...}, ...]
=================================================


=================================================
🔹🔹 COLLECTION - create a card collection 🔹🔹
Colection types:
        - Commander,
        - Standard,
        - Set,
        - Custom
    refer to collection validators below
=================================================
ROUTE /api/collections
=================================================

🔹CREATE COMMANDER COLLECTION🔹- working ✓
=================================================
POST /create 
- use mongodb id for user 
- initial collection creation without 
    - cards
    - validations
BODY
create collection for all types
{
  "userId": "693b500ed732263b7bb6daf3",
  "name": "My Commander Deck",
  "type": "Commander",
  "cards": [],
}
PAYLOAD
Commander:
{"name":"My Commander Deck","type":"Commander","userId":"693b500ed732263b7bb6daf3","cards":[],"subCollections":[],"_id":"693b5db7d732263b7bb6db03","createdAt":"2025-12-12T00:11:35.230Z","__v":0}

Standard:
{"name":"My Standard Deck","type":"Standard","userId":"693b500ed732263b7bb6daf3","cards":[],"subCollections":[],"_id":"693b5e60d732263b7bb6db05","createdAt":"2025-12-12T00:14:24.097Z","__v":0}

Modern:
{"name":"My Modern Deck","type":"Modern","userId":"693b500ed732263b7bb6daf3","cards":[],"subCollections":[],"_id":"693b5ea5d732263b7bb6db07","createdAt":"2025-12-12T00:15:33.370Z","__v":0}

Limited:
{"name":"My Limited Deck","type":"Limited","userId":"693b500ed732263b7bb6daf3","cards":[],"subCollections":[],"_id":"693b5ed8d732263b7bb6db09","createdAt":"2025-12-12T00:16:24.306Z","__v":0}

DeckList:
{"name":"My Deck List","type":"DeckList","userId":"693b500ed732263b7bb6daf3","cards":[],"subCollections":[],"_id":"693b5f04d732263b7bb6db0b","createdAt":"2025-12-12T00:17:08.695Z","__v":0}

SetCollection:
{"name":"My Set Collection","type":"SetCollection","userId":"693b500ed732263b7bb6daf3","cards":[],"subCollections":[],"_id":"693b5f2cd732263b7bb6db0d","createdAt":"2025-12-12T00:17:48.243Z","__v":0}

GeneralCollection:
{"name":"My General Collection","type":"GeneralCollection","userId":"693b500ed732263b7bb6daf3","cards":[],"subCollections":[],"_id":"693b5f71d732263b7bb6db0f","createdAt":"2025-12-12T00:18:57.445Z","__v":0}

Binder:
{"name":"My Binder","type":"Binder","userId":"693b500ed732263b7bb6daf3","cards":[],"subCollections":[],"_id":"693b5f96d732263b7bb6db11","createdAt":"2025-12-12T00:19:34.228Z","__v":0}

Pauper:
{"error":"Failed to create collection"}
-------------------------------------------------

=================================================
🔹ADD CARD TO COLLECTION🔹- working ✓
=================================================
POST /api/collections/addCard 
BODY
- use mongoDB ids 
- use collection mdb ids from above coll creations


Commander Collection
=================================================
- 1. add banned card 
{
  "collectionId": "693b500ed732263b7bb6daf3",
  "cardId": "693b6389d732263b7bb6db14"
}
PAYLOAD
cards: Array (1)
0: 693b6389d732263b7bb6db14
-------------------------------------------------
- 2. add multiple of a card - sent > 2 times
{
  "collectionId": "693b500ed732263b7bb6daf3",
  "cardId": "693b6389d732263b7bb6db14"
}
PAYLOAD - only allowed one ????
cards: Array (1)
0: 693b6389d732263b7bb6db14 - banned card
-------------------------------------------------
- did not add a legendary ctr - to trigger val


Standard Collection
=================================================
- 1. 
{
  "collectionId": "693b500ed732263b7bb6daf3",
  "cardId": "693b5376d732263b7bb6daf6"
}
PAYLOAD
cards: Array (1)
0: 693b5376d732263b7bb6daf6 - not in std set []
-------------------------------------------------
- 2. add multiple of a card - sent > 2 times
{
  "collectionId": "693b500ed732263b7bb6daf3",
  "cardId": "693b5b6dd732263b7bb6db00"
}
PAYLOAD - only allowed one ????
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
PAYLOAD
{"_id":"693b5ea5d732263b7bb6db07","name":"My Modern Deck","type":"Modern","userId":"693b500ed732263b7bb6daf3","cards": ...
..."name":"Time Walk","manaCost":"{1}{U}","cmc":2,"typeLine":"Sorcery", ... }

- 2. add banned card - Mox Opal
{
  "collectionId": "693b5ea5d732263b7bb6db07",
  "cardId": "693b684262420178c32f7639"
}
PAYLOAD
mox opal - banned card

-------------------------------------------------

🔹GET USER COLLECTIONS🔹- working ✓
=================================================
GET /api/collections/user/693b500ed732263b7bb6daf3
PAYLOAD
[{ ... }, { ... } ...]
-------------------------------------------------

🔹GET ONE COLLECTION🔹
=================================================

-------------------------------------------------

🔹REMOVE CARD FROM COLLECTION🔹
=================================================
DELETE http://localhost:8080/api/collections/693929de8fea98228dacafc3/remove-card/6938b9b3a4d013364e6de120
PAYLOAD
-------------------------------------------------


=================================================
🔹VALIDATE A COLLECTION🔹
=================================================
GET http://localhost:8080/api/collections/693b5db7d732263b7bb6db03/validate 
- Commander collection example - working ✓
PAYLOAD
{"errors":["Card \"Time Walk\" is banned in Commander.","Card \"Black Lotus\" is banned in Commander.","Commander deck must have a legendary creature as commander.","Commander deck must contain exactly one legendary creature, found 0."],"warnings":[]}
-------------------------------------------------
GET GET http://localhost:8080/api/collections/693b5e60d732263b7bb6db05/validate 
- Standard collection example - working ✓
PAYLOAD
{"errors":["Standard decks must contain at least 60 cards.","\"Black Lotus\" is not from a Standard legal set.","\"Battle Cry Goblin\" is not from a Standard legal set."],"warnings":[]}
-------------------------------------------------
GET GET http://localhost:8080/api/collections/693b5ea5d732263b7bb6db07/validate 
- Modern collection example - working ✓
PAYLOAD
{"errors":["\"Mox Opal\" is banned in Modern.","Modern decks must contain at least 60 cards."],"warnings":[]}
-------------------------------------------------


🔹DELETE A COLLECTION🔹
=================================================


===================================================
COLLECTION VALIDATORS DIRECTORY
===================================================
validators/
  collectionValidator.js
  index.js
  rules/
    shared/
      validateCardExists.js
      validateCardQuantity.js
      validateDuplicateCardObjects.js
      validateNoEmptyNames.js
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