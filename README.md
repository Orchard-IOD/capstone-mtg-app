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
********  BACKEND POSTMAN TESTS  ****************
=================================================
BASE ROUTE: https://localhost:8080
=================================================


=================================================
**** AUTH - register and login user  ************
=================================================
ROUTE /api/auth
=================================================

REGISTER
=================================================
POST /register - working ✓
BODY
    {
    "userName": "orchard",
    "email": "orchard@example.com",
    "password": "hpw123"
    }
PAYLOAD 
- userName
- email
- password - hashed
- savedCards []
- collections []
- _id: 6938b2ba48e9a4356732b6f7 - 
- timestamps

LOGIN
=================================================
POST /login - working ✓
BODY
{
"email": "orchard@example.com",
"password": "hpw123"
}
PAYLOAD 
- token
- userId
=================================================


=================================================
** SAVEDCARD - search/save/retreive/show card ***  
=================================================
ROUTE /api/cards
=================================================

SEARCH for card
=================================================
GET /search?q=black+lotus - working ✓
PAYLOAD - [{...},{...}]
-------------------------------------------------
GET /api/cards/bd8fa327-dd41-4737-8f19-2cf5eb1f7cdd 
    use SF card id as param - working ✓
PAYLOAD - { ...Black Lotus }
-------------------------------------------------

SAVE card
=================================================
POST /api/cards/save - working ✓
BODY
{
    "userId": "6938b2ba48e9a4356732b6f7",
    "card": {
    "id": "bd8fa327-dd41...",
    "name": "Black Lotus",
    ...
}
PAYLOAD
- _id: "6937de8a06a6c1a52a4bbba4"
- userId: "6938b2ba48e9a4356732b6f7"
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

SHOW SAVED cards
=================================================
GET /saved/6938b2ba48e9a4356732b6f7 - working ✓
PAYLOAD [{...}]
=================================================


=================================================
**** COLLECTION - create a card collection ******
Colection types:
        - Commander,
        - Standard,
        - Set,
        - Custom
    refer to collection validators below
=================================================
ROUTE /api/collections
=================================================

 CREATE STANDARD COLLECTION
=================================================
POST /create - non-commander 
use mdb id's for user and card
BODY
{
  "userId": "6938b2ba48e9a4356732b6f7",
  "name": "Standard Deck",
  "type": "Standard",
  "cards": ["6938b9b3a4d013364e6de120"]
}

POST /api/collections/add-card - working
BODY
{
  "collectionId": "693765dd087d844aa8c3cc29",
  "cardId": "6937692c087d844aa8c3cc2c"
}

GET /api/collections/user/693759cad561999a73278630 - working

===================================================
POTENTIAL TODO's ????
✅ Add update card quantity endpoint
✅ Add remove card from collection
✅ Add remove card from savedCards
✅ Add sub-collections (e.g., Sideboard, Maybeboard)
✅ Add JWT-protected routes
✅ Help build the frontend workflow in React
✅ Create Postman Collections JSON to import
✅ Build search + save UI using Scryfall
===================================================
COLLECTION VALIDATORS
===================================================
├── validators/
│   ├── index.js                  ← main validator loader/runner
│   │
│   ├── rules/                    ← individual validation rules
│   │   ├── commander/
│   │   │   ├── validateCommanderBannedList.js
│   │   │   ├── validateCommanderColors.js
│   │   │   ├── validateCommanderDeckSize.js
│   │   │   ├── validateCommanderIsLegendary.js
│   │   │   ├── validateCommanderIsSet.js
│   │   │   └── validateSingletonRule.js
│   │   │
│   │   ├── standard/
│   │   │   ├── validateStandardMaxCopies.js
│   │   │   ├── validateStandardDeckSize.js
│   │   │   ├── validateStandardLegalSet.js
│   │   │   └── ...
│   │   │
│   │   ├── shared/
│   │   │   ├── validateCardExists.js
│   │   │   ├── validateCardQuantity.js
│   │   │   └── ...
│   │
│   └── collectionValidator.js    
│   └── index.js    